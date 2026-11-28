import sys
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance, ImageOps

def create_studio_backdrop(width, height):
    # Radial studio light gradient (slate-blue / executive navy)
    # Center of light slightly above center (behind subject's head/shoulders)
    cx = width * 0.5
    cy = height * 0.42
    
    # Coordinates grid
    y, x = np.ogrid[:height, :width]
    
    # Normalized radial distance with elliptical stretch for portrait orientation
    dx = (x - cx) / (width * 0.55)
    dy = (y - cy) / (height * 0.50)
    dist = np.sqrt(dx**2 + dy**2)
    dist = np.clip(dist, 0.0, 1.6)
    
    # Smooth Hermite curve for light falloff
    t = dist / 1.6
    # Smoothstep interpolation
    s = t * t * (3 - 2 * t)
    
    # Center light color: refined executive slate blue #2c3e55 -> [44, 62, 85]
    # Mid-tone color: #1c293a -> [28, 41, 58]
    # Outer vignette color: rich deep midnight navy #0c131d -> [12, 19, 29]
    
    # Multi-stop color blending
    c_center = np.array([48, 68, 92], dtype=np.float32)
    c_mid = np.array([28, 40, 56], dtype=np.float32)
    c_edge = np.array([12, 17, 26], dtype=np.float32)
    
    # Blend center to mid for s in [0, 0.5], mid to edge for s in [0.5, 1.0]
    r = np.zeros((height, width), dtype=np.float32)
    g = np.zeros((height, width), dtype=np.float32)
    b = np.zeros((height, width), dtype=np.float32)
    
    mask1 = s < 0.5
    t1 = s[mask1] * 2.0
    r[mask1] = c_center[0] * (1 - t1) + c_mid[0] * t1
    g[mask1] = c_center[1] * (1 - t1) + c_mid[1] * t1
    b[mask1] = c_center[2] * (1 - t1) + c_mid[2] * t1
    
    mask2 = ~mask1
    t2 = (s[mask2] - 0.5) * 2.0
    r[mask2] = c_mid[0] * (1 - t2) + c_edge[0] * t2
    g[mask2] = c_mid[1] * (1 - t2) + c_edge[1] * t2
    b[mask2] = c_mid[2] * (1 - t2) + c_edge[2] * t2
    
    # Add imperceptible studio dither noise to prevent color banding
    np.random.seed(42)
    noise = (np.random.rand(height, width) - 0.5) * 1.8
    r = np.clip(r + noise, 0, 255).astype(np.uint8)
    g = np.clip(g + noise, 0, 255).astype(np.uint8)
    b = np.clip(b + noise, 0, 255).astype(np.uint8)
    
    rgb = np.stack([r, g, b], axis=-1)
    return Image.fromarray(rgb, 'RGB')

def process_portrait(transparent_path, output_path):
    foreground = Image.open(transparent_path).convert('RGBA')
    width, height = foreground.size
    print(f"Loaded foreground {transparent_path}: {width}x{height}")
    
    # Separate channels
    r, g, b, a = foreground.split()
    
    # Slight alpha cleanup: smooth the edge slightly to eliminate harsh pixels
    alpha_smooth = a.filter(ImageFilter.GaussianBlur(radius=0.5))
    
    # Enhance foreground subject slightly for professional crispness
    rgb_fg = Image.merge('RGB', (r, g, b))
    
    # Subtle sharpness enhancement
    sharp_enhancer = ImageEnhance.Sharpness(rgb_fg)
    rgb_fg = sharp_enhancer.enhance(1.2)
    
    # Subtle contrast & brightness enhancement
    contrast_enhancer = ImageEnhance.Contrast(rgb_fg)
    rgb_fg = contrast_enhancer.enhance(1.06)
    
    # Recombine enhanced foreground
    fg_enhanced = Image.merge('RGBA', (*rgb_fg.split(), alpha_smooth))
    
    # Create studio background
    backdrop = create_studio_backdrop(width, height).convert('RGBA')
    
    # Create realistic studio soft drop shadow behind subject
    shadow_mask = alpha_smooth.filter(ImageFilter.GaussianBlur(radius=28))
    # Dim the shadow mask
    shadow_alpha = shadow_mask.point(lambda p: int(p * 0.38))
    shadow_img = Image.new('RGBA', (width, height), (5, 8, 12, 0))
    shadow_img.putalpha(shadow_alpha)
    
    # Slight downward offset for shadow
    shadow_offset = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    shadow_offset.paste(shadow_img, (0, 10))
    
    # Composite: backdrop -> shadow -> foreground
    composite = Image.alpha_composite(backdrop, shadow_offset)
    composite = Image.alpha_composite(composite, fg_enhanced)
    
    # Final subtle studio vignette around the very outer borders
    final_rgb = composite.convert('RGB')
    
    # Save high-res optimized PNG
    final_rgb.save(output_path, 'PNG', optimize=True)
    print(f"Professional corporate portrait successfully saved to {output_path}")

if __name__ == '__main__':
    transparent_path = sys.argv[1] if len(sys.argv) > 1 else 'assets/images/profile-transparent.png'
    output_path = sys.argv[2] if len(sys.argv) > 2 else 'assets/images/profile-professional.png'
    process_portrait(transparent_path, output_path)
