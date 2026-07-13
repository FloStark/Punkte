import os
import subprocess

# We will crop the images from the screenshots using raw RGB data and ImageMagick's convert.
width = 1290
height = 2796
x_scan = 150 # scan line vertically at x=150 (middle of the left-hand square images)

screenshots = [
    {"file": "screen/IMG_0038.PNG", "start_y": 2100, "names": ["reward_1", "reward_2", "reward_3"]},
    {"file": "screen/IMG_0039.PNG", "start_y": 0, "names": ["semmel_dup", "bagel_dup", "reward_4", "reward_5", "reward_6", "reward_7", "reward_8", "reward_9"]},
    {"file": "screen/IMG_0040.PNG", "start_y": 0, "names": ["reward_10", "reward_11", "reward_12", "reward_13", "reward_14", "reward_15", "reward_16", "reward_17"]},
    {"file": "screen/IMG_0041.PNG", "start_y": 0, "names": ["kaffee_dup", "mittag_dup", "reward_18", "reward_19"]}
]

for sc in screenshots:
    filename = sc["file"]
    if not os.path.exists(filename):
        print(f"File not found: {filename}")
        continue
        
    print(f"\nProcessing {filename}...")
    
    # Export raw RGB bytes using convert
    raw_file = "temp.raw"
    subprocess.run(["convert", filename, "-depth", "8", f"RGB:{raw_file}"])
    
    with open(raw_file, "rb") as f:
        data = f.read()
        
    # Find vertical spans of non-white pixels at x_scan
    spans = []
    in_span = False
    span_start = 0
    
    # We scan from start_y to height
    for y in range(sc["start_y"], height):
        idx = (y * width + x_scan) * 3
        if idx + 2 >= len(data):
            break
        r, g, b = data[idx], data[idx+1], data[idx+2]
        
        # If not white (threshold 250)
        is_not_white = (r < 250 or g < 250 or b < 250)
        
        if is_not_white:
            if not in_span:
                in_span = True
                span_start = y
        else:
            if in_span:
                in_span = False
                span_height = y - span_start
                if 120 < span_height < 250: # square size is ~170-200px
                    spans.append((span_start, y))
                    
    # Clean up raw file
    if os.path.exists(raw_file):
        os.remove(raw_file)
        
    print(f"Found {len(spans)} spans in {filename}: {spans}")
    
    # Crop each span
    names = sc["names"]
    for i, (y_start, y_end) in enumerate(spans):
        if i >= len(names):
            print(f"Warning: More spans found than names listed! Span: {y_start}-{y_end}")
            continue
            
        name = names[i]
        if name.endswith("_dup"):
            print(f"Skipping duplicate: {name}")
            continue
            
        span_h = y_end - y_start
        y_mid = y_start + span_h // 2
        
        # Scan horizontally to find exact image bounds
        # Left scan
        x_start = x_scan
        while x_start > 0:
            idx = (y_mid * width + x_start) * 3
            r, g, b = data[idx], data[idx+1], data[idx+2]
            if r >= 250 and g >= 250 and b >= 250:
                break
            x_start -= 1
            
        # Right scan
        x_end = x_scan
        while x_end < width - 1:
            idx = (y_mid * width + x_end) * 3
            r, g, b = data[idx], data[idx+1], data[idx+2]
            if r >= 250 and g >= 250 and b >= 250:
                break
            x_end += 1
            
        img_w = x_end - x_start
        img_h = span_h
        
        # Adjust crop values to be slightly inside or centered
        crop_cmd = [
            "convert", filename,
            "-crop", f"{img_w}x{img_h}+{x_start}+{y_start}",
            f"clickdummy/assets/{name}.png"
        ]
        print(f"Cropping {name}: {' '.join(crop_cmd)}")
        subprocess.run(crop_cmd)

print("\nFinished cropping reward images!")
