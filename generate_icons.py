import zlib
import struct
import os

def create_png(width, height, draw_func):
    raw_data = bytearray()
    for y in range(height):
        raw_data.append(0)  # Filter type: None
        for x in range(width):
            r, g, b, a = draw_func(x, y, width, height)
            raw_data.extend([r, g, b, a])
            
    # PNG signature
    png = bytearray(b'\x89PNG\r\n\x1a\n')
    
    # IHDR chunk
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 6, 0, 0, 0)
    ihdr_crc = zlib.crc32(b'IHDR' + ihdr_data)
    png.extend(struct.pack('>I', len(ihdr_data)) + b'IHDR' + ihdr_data + struct.pack('>I', ihdr_crc))
    
    # IDAT chunk
    compressed = zlib.compress(bytes(raw_data), 9)
    idat_crc = zlib.crc32(b'IDAT' + compressed)
    png.extend(struct.pack('>I', len(compressed)) + b'IDAT' + compressed + struct.pack('>I', idat_crc))
    
    # IEND chunk
    iend_crc = zlib.crc32(b'IEND')
    png.extend(struct.pack('>I', 0) + b'IEND' + struct.pack('>I', iend_crc))
    
    return bytes(png)

def icon_drawer(x, y, w, h):
    # Normalized coords [0, 1]
    nx = x / (w - 1) if w > 1 else 0.5
    ny = y / (h - 1) if h > 1 else 0.5
    
    # Rounded rectangle background (Temu vibrant orange: #FB7701 -> 251, 119, 1)
    # Check corner rounding
    radius = 0.2
    in_bg = True
    
    cx = nx if nx >= 0.5 else 1.0 - nx
    cy = ny if ny >= 0.5 else 1.0 - ny
    
    corner_x = 1.0 - radius
    corner_y = 1.0 - radius
    
    if cx > corner_x and cy > corner_y:
        dist_sq = (cx - corner_x)**2 + (cy - corner_y)**2
        if dist_sq > radius**2:
            in_bg = False
            
    if not in_bg:
        return (0, 0, 0, 0)
        
    # Draw an eye with slash (hide / eye-slash) or a tag with an X
    # Center circle / eye shape
    # Orange gradient
    r_bg, g_bg, b_bg = int(255 - ny * 30), 102, 0
    
    # Draw simple cross-out / eye / T icon
    # White diagonal slash from top-left to bottom-right
    # Eye pupil / center badge
    dist_center = ((nx - 0.5)**2 + (ny - 0.5)**2)**0.5
    
    # Badge rectangle in center (representing the "Yerel" green badge)
    is_badge = (0.2 <= nx <= 0.8) and (0.35 <= ny <= 0.65)
    
    # Diagonal red/white slash across the badge
    # line: ny = nx
    slash_dist = abs(ny - nx)
    is_slash = slash_dist < 0.12 and (0.15 <= nx <= 0.85)
    
    if is_slash:
        # White/Red slash
        return (255, 255, 255, 255)
        
    if is_badge:
        # Green border / badge like "Yerel" tag: #00A650 -> 0, 166, 80
        is_badge_border = (nx < 0.26 or nx > 0.74 or ny < 0.41 or ny > 0.59)
        if is_badge_border:
            return (255, 255, 255, 255)
        else:
            return (16, 185, 129, 255)
            
    return (r_bg, g_bg, b_bg, 255)

os.makedirs('icons', exist_ok=True)
for size in [16, 48, 128]:
    png_data = create_png(size, size, icon_drawer)
    with open(f'icons/icon{size}.png', 'wb') as f:
        f.write(png_data)
print("Icons generated successfully!")
