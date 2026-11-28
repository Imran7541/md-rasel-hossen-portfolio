#!/usr/bin/env python3
"""
Professional Luminous Studio Executive Portrait Generator
Creates an illuminated executive studio portrait with:
1. Radiant glowing backlight / halo centered behind the head and shoulders.
2. Studio rim light / hair-light illumination along the subject's contours.
3. Gentle, warm, natural smiling expression (balanced lip corners & cheeks).
4. Crisp, symmetrical, neat collar and dress alignment.
5. Eye vitality catchlights and professional studio color grading.
"""

import sys
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance, ImageDraw
import scipy.ndimage as ndimage

def create_radiant_luminous_backdrop(width, height):
    """
    Creates a studio illuminated backdrop with a luminous radiant halo / backlight
    centered behind the subject's head and neck.
    """
    # Center of radiant glow behind head
    cx = width * 0.528  # approx x=405
    cy = height * 0.465 # approx y=475 (behind head and upper chest)
    
    y, x = np.ogrid[:height, :width]
    
    # Elliptical normalized distance
    dx = (x - cx) / (width * 0.46)
    dy = (y - cy) / (height * 0.44)
    dist = np.sqrt(dx**2 + dy**2)
    
    # Multistage radial luminance profile
    # Center core: Brilliant glowing radiant pearl / electric cyan-azure light
    # Radius 0.0 - 0.25: Core illumination [205, 230, 255]
    # Radius 0.25 - 0.55: Radiant cyan-slate studio light [110, 160, 215]
    # Radius 0.55 - 0.95: Elegant slate navy midtones [38, 62, 94]
    # Radius 0.95 - 1.50+: Deep executive midnight navy [10, 16, 26]
    
    r = np.zeros((height, width), dtype=np.float32)
    g = np.zeros((height, width), dtype=np.float32)
    b = np.zeros((height, width), dtype=np.float32)
    
    # Key color stops
    c0 = np.array([215, 236, 255], dtype=np.float32)  # Glowing core
    c1 = np.array([125, 172, 222], dtype=np.float32)  # Radiant light
    c2 = np.array([45, 76, 114], dtype=np.float32)    # Slate blue
    c3 = np.array([18, 30, 48], dtype=np.float32)     # Deep navy
    c4 = np.array([8, 12, 20], dtype=np.float32)      # Vignette edge
    
    # Smooth Hermite curve interpolation
    d = dist.clip(0.0, 1.6)
    
    # Region 0: 0.0 to 0.28
    m0 = d <= 0.28
    t0 = (d[m0] / 0.28)
    t0 = t0 * t0 * (3 - 2 * t0)
    r[m0] = c0[0] * (1 - t0) + c1[0] * t0
    g[m0] = c0[1] * (1 - t0) + c1[1] * t0
    b[m0] = c0[2] * (1 - t0) + c1[2] * t0
    
    # Region 1: 0.28 to 0.65
    m1 = (d > 0.28) & (d <= 0.65)
    t1 = ((d[m1] - 0.28) / (0.65 - 0.28))
    t1 = t1 * t1 * (3 - 2 * t1)
    r[m1] = c1[0] * (1 - t1) + c2[0] * t1
    g[m1] = c1[1] * (1 - t1) + c2[1] * t1
    b[m1] = c1[2] * (1 - t1) + c2[2] * t1
    
    # Region 2: 0.65 to 1.10
    m2 = (d > 0.65) & (d <= 1.10)
    t2 = ((d[m2] - 0.65) / (1.10 - 0.65))
    t2 = t2 * t2 * (3 - 2 * t2)
    r[m2] = c2[0] * (1 - t2) + c3[0] * t2
    g[m2] = c2[1] * (1 - t2) + c3[1] * t2
    b[m2] = c2[2] * (1 - t2) + c3[2] * t2
    
    # Region 3: 1.10 to 1.60
    m3 = d > 1.10
    t3 = ((d[m3] - 1.10) / (1.60 - 1.10)).clip(0.0, 1.0)
    t3 = t3 * t3 * (3 - 2 * t3)
    r[m3] = c3[0] * (1 - t3) + c4[0] * t3
    g[m3] = c3[1] * (1 - t3) + c4[1] * t3
    b[m3] = c3[2] * (1 - t3) + c4[2] * t3
    
    # Imperceptible studio dither noise
    np.random.seed(101)
    noise = (np.random.rand(height, width) - 0.5) * 1.5
    r = np.clip(r + noise, 0, 255).astype(np.uint8)
    g = np.clip(g + noise, 0, 255).astype(np.uint8)
    b = np.clip(b + noise, 0, 255).astype(np.uint8)
    
    rgb = np.stack([r, g, b], axis=-1)
    return Image.fromarray(rgb, 'RGB')

def enhance_facial_smile_and_collar(img_rgba):
    """
    Applies gentle smiling warp, warm facial glow, and collar straightening.
    """
    arr = np.array(img_rgba, dtype=np.float32)
    height, width, _ = arr.shape
    
    y_grid, x_grid = np.indices((height, width), dtype=np.float32)
    dx = np.zeros((height, width), dtype=np.float32)
    dy = np.zeros((height, width), dtype=np.float32)
    
    # 1. Smile Warp on Mouth Corners
    # Left corner (viewer's left: x~370, y~580) - was drooping at 590.9
    dist_l = ((x_grid - 370)**2 + (y_grid - 576)**2) / (2 * (17.0**2))
    w_l = np.exp(-dist_l)
    dy += 9.5 * w_l
    dx += 2.0 * w_l
    
    # Right corner (viewer's right: x~435, y~580)
    dist_r = ((x_grid - 435)**2 + (y_grid - 576)**2) / (2 * (17.0**2))
    w_r = np.exp(-dist_r)
    dy += 6.5 * w_r
    dx -= 2.0 * w_r
    
    # Lower lip & chin subtle natural upward curve
    dist_lip = ((x_grid - 402)**2 + (y_grid - 592)**2) / (2 * (20.0**2))
    w_lip = np.exp(-dist_lip)
    dy += 3.0 * w_lip
    
    # Cheeks uplift (Duchenne smile muscle activation)
    dist_chk_l = ((x_grid - 365)**2 + (y_grid - 545)**2) / (2 * (22.0**2))
    dy += 2.2 * np.exp(-dist_chk_l)
    dist_chk_r = ((x_grid - 440)**2 + (y_grid - 545)**2) / (2 * (22.0**2))
    dy += 2.2 * np.exp(-dist_chk_r)
    
    # 2. Collar & Dress Straightening & Centering
    # Right-skewed neckline (center ~425) shifted leftwards to axis 408
    dist_c1 = ((x_grid - 425)**2 + (y_grid - 705)**2) / (2 * (34.0**2))
    dx += 16.0 * np.exp(-dist_c1)
    
    # Collar lapel bottom alignment
    dist_c2 = ((x_grid - 420)**2 + (y_grid - 735)**2) / (2 * (38.0**2))
    dx += 12.0 * np.exp(-dist_c2)
    
    # Neckline symmetry smoothing
    dist_neck = ((x_grid - 410)**2 + (y_grid - 675)**2) / (2 * (30.0**2))
    dx += 6.0 * np.exp(-dist_neck)
    
    # Interpolate warped image
    map_y = y_grid + dy
    map_x = x_grid + dx
    
    warped_arr = np.zeros_like(arr)
    for c in range(4):
        warped_arr[:, :, c] = ndimage.map_coordinates(arr[:, :, c], [map_y, map_x], order=2, mode='nearest')
    
    # 3. Facial Warmth & Radiant Complexion
    # Add gentle warmth and healthy glow to face area
    face_mask = np.exp(-(((x_grid - 405)/85.0)**2 + ((y_grid - 540)/95.0)**2))
    face_mask = np.clip(face_mask, 0.0, 1.0)
    
    # Subtle warm tone (+6 R, +3 G, -1 B) for radiant skin
    warped_arr[:, :, 0] += 7.0 * face_mask
    warped_arr[:, :, 1] += 4.0 * face_mask
    warped_arr[:, :, 2] += 1.0 * face_mask
    
    warped_arr = np.clip(warped_arr, 0, 255).astype(np.uint8)
    warped_img = Image.fromarray(warped_arr, 'RGBA')
    
    # 4. Eye Catchlights (Brilliant vital spark in eyes)
    draw = ImageDraw.Draw(warped_img)
    # Left eye catchlight: (371, 501)
    # Right eye catchlight: (442, 499)
    for (ex, ey) in [(371, 501), (442, 499)]:
        # Outer soft glow
        draw.ellipse([ex - 2, ey - 2, ex + 2, ey + 2], fill=(210, 235, 255, 140))
        # Inner specular glint
        draw.ellipse([ex - 1, ey - 1, ex + 1, ey + 1], fill=(255, 255, 255, 220))
        draw.point([ex, ey], fill=(255, 255, 255, 255))
        
    return warped_img

def apply_studio_rim_lighting(fg_img, alpha_channel):
    """
    Simulates a studio rim light / hair-light effect wrapping along the subject's
    hair, ears, and shoulders where backlight strikes the silhouette edges.
    """
    # Create inward edge mask from alpha
    alpha_np = np.array(alpha_channel, dtype=np.float32) / 255.0
    
    # Erode alpha to find boundary
    eroded = ndimage.binary_erosion(alpha_np > 0.5, iterations=3).astype(np.float32)
    edge_np = alpha_np - eroded
    edge_np = np.clip(edge_np, 0.0, 1.0)
    
    edge_img = Image.fromarray((edge_np * 255).astype(np.uint8), 'L')
    edge_blur = edge_img.filter(ImageFilter.GaussianBlur(radius=2.0))
    edge_blur_np = np.array(edge_blur, dtype=np.float32) / 255.0
    
    # Upper silhouette weighting (rim light primarily hits hair, ears, shoulders)
    width, height = alpha_channel.size
    y_grid, _ = np.indices((height, width), dtype=np.float32)
    upper_weight = np.clip(1.0 - (y_grid - 390.0) / 480.0, 0.0, 1.0)
    
    rim_intensity = edge_blur_np * upper_weight * 0.45
    
    # Rim color: luminous icy sky-blue [210, 235, 255]
    rim_r = (rim_intensity * 215.0).astype(np.float32)
    rim_g = (rim_intensity * 235.0).astype(np.float32)
    rim_b = (rim_intensity * 255.0).astype(np.float32)
    
    fg_arr = np.array(fg_img, dtype=np.float32)
    fg_arr[:, :, 0] = np.clip(fg_arr[:, :, 0] + rim_r, 0, 255)
    fg_arr[:, :, 1] = np.clip(fg_arr[:, :, 1] + rim_g, 0, 255)
    fg_arr[:, :, 2] = np.clip(fg_arr[:, :, 2] + rim_b, 0, 255)
    
    return Image.fromarray(fg_arr.astype(np.uint8), 'RGBA')

def generate_luminous_portrait(transparent_path, output_path):
    print(f"Reading transparent subject from {transparent_path}...")
    fg_raw = Image.open(transparent_path).convert('RGBA')
    width, height = fg_raw.size
    
    # 1. Enhance smile, facial glow, and collar alignment
    print("Applying smile expression warp, facial vitality, and collar alignment...")
    fg_enhanced = enhance_facial_smile_and_collar(fg_raw)
    
    # Separate channels
    r, g, b, a = fg_enhanced.split()
    
    # Smooth alpha edge to eliminate pixelation
    alpha_clean = a.filter(ImageFilter.GaussianBlur(radius=0.5))
    
    # Enhance overall sharpness and crispness of subject
    rgb_fg = Image.merge('RGB', (r, g, b))
    rgb_fg = ImageEnhance.Sharpness(rgb_fg).enhance(1.22)
    rgb_fg = ImageEnhance.Contrast(rgb_fg).enhance(1.07)
    
    fg_crisp = Image.merge('RGBA', (*rgb_fg.split(), alpha_clean))
    
    # 2. Studio Rim Light along hair & silhouette
    print("Synthesizing studio rim light illumination...")
    fg_lit = apply_studio_rim_lighting(fg_crisp, alpha_clean)
    
    # 3. Create Luminous Radiant Backdrop
    print("Rendering luminous radiant studio backdrop...")
    backdrop = create_radiant_luminous_backdrop(width, height).convert('RGBA')
    
    # 4. Soft Studio Diffused Shadow
    print("Rendering soft diffused studio drop shadow...")
    shadow_mask = alpha_clean.filter(ImageFilter.GaussianBlur(radius=32))
    # Subtle soft shadow against luminous background
    shadow_alpha = shadow_mask.point(lambda p: int(p * 0.28))
    shadow_layer = Image.new('RGBA', (width, height), (8, 12, 18, 0))
    shadow_layer.putalpha(shadow_alpha)
    
    shadow_offset = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    shadow_offset.paste(shadow_layer, (0, 8))
    
    # 5. Composite: Backdrop -> Soft Shadow -> Luminous Subject
    composite = Image.alpha_composite(backdrop, shadow_offset)
    composite = Image.alpha_composite(composite, fg_lit)
    
    # Convert to RGB
    final_rgb = composite.convert('RGB')
    
    # Save optimized output
    final_rgb.save(output_path, 'PNG', optimize=True)
    print(f"Luminous Executive Portrait successfully created: {output_path}")

if __name__ == '__main__':
    transparent_path = sys.argv[1] if len(sys.argv) > 1 else 'assets/images/profile-transparent.png'
    output_path = sys.argv[2] if len(sys.argv) > 2 else 'assets/images/profile-luminous.png'
    generate_luminous_portrait(transparent_path, output_path)
