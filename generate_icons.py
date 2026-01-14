#!/usr/bin/env python3
"""
生成插件图标占位符
使用 macOS 的 sips 命令创建简单图标
"""

import subprocess
import os
import sys

def create_icon_with_sips(size, filename):
    """使用 sips 命令创建图标"""
    try:
        # 创建一个临时的单色 PNG 文件
        temp_file = f'/tmp/icon_temp_{size}.png'
        
        # 使用 sips 创建指定大小的蓝色图标
        # 先创建一个 1x1 的 PNG，然后调整大小
        cmd = f'sips -z {size} {size} --setProperty format png /System/Library/CoreServices/CoreTypes.bundle/Contents/Resources/GenericDocumentIcon.icns --out {temp_file} 2>/dev/null || echo "PNG" | sips --setProperty format png --resampleHeightWidthMax {size} /System/Library/CoreServices/CoreTypes.bundle/Contents/Resources/GenericDocumentIcon.icns --out {temp_file} 2>/dev/null'
        
        # 如果上面的方法不行，使用更简单的方法：创建一个纯色图片
        # 使用 ImageMagick 或者直接创建最小 PNG
        result = subprocess.run(['which', 'convert'], capture_output=True)
        if result.returncode == 0:
            # 使用 ImageMagick
            subprocess.run(['convert', '-size', f'{size}x{size}', 'xc:#4285f4', filename], check=True)
            print(f"已创建: {filename} ({size}x{size})")
            return True
        else:
            # 使用 Python 创建最小有效 PNG
            return create_minimal_png(size, filename)
    except Exception as e:
        print(f"使用 sips 失败: {e}")
        return create_minimal_png(size, filename)

def create_minimal_png(size, filename):
    """创建带日历图标的 PNG 文件"""
    import struct
    import zlib
    import math
    
    width = size
    height = size
    center_x = width // 2
    center_y = height // 2
    
    # 创建图像数据数组
    pixels = []
    
    for y in range(height):
        row = []
        for x in range(width):
            # 计算到中心的距离（用于圆角）
            dx = x - center_x
            dy = y - center_y
            dist = math.sqrt(dx*dx + dy*dy)
            max_dist = width * 0.45  # 圆角半径
            
            # 背景渐变（从浅蓝到深蓝）
            bg_r, bg_g, bg_b = 66, 133, 244  # #4285f4
            if dist < max_dist:
                # 渐变效果
                gradient = (dist / max_dist) * 0.3
                r = int(bg_r * (1 - gradient))
                g = int(bg_g * (1 - gradient))
                b = int(bg_b * (1 - gradient))
            else:
                # 圆角外的透明区域（白色背景）
                r, g, b = 255, 255, 255
            
            # 绘制日历图标
            if dist < max_dist:
                # 日历主体位置
                cal_w = int(width * 0.5)
                cal_h = int(height * 0.5)
                cal_x = center_x - cal_w // 2
                cal_y = center_y - cal_h // 2 + int(height * 0.05)
                
                # 检查是否在日历范围内
                if cal_x <= x < cal_x + cal_w and cal_y <= y < cal_y + cal_h:
                    # 日历顶部装订线（深蓝色）
                    if y < cal_y + cal_h // 4:
                        r, g, b = 52, 120, 232  # #357ae8
                    else:
                        # 日历主体（白色）
                        r, g, b = 255, 255, 255
                        
                        # 绘制日期数字区域（小方块）
                        if size >= 48:
                            # 绘制网格线
                            grid_size = cal_w // 3
                            grid_x = cal_x + (x - cal_x) // grid_size * grid_size
                            grid_y = cal_y + cal_h // 4 + ((y - cal_y - cal_h // 4) // (cal_h * 3 // 4 // 2)) * (cal_h * 3 // 4 // 2)
                            
                            # 简单的日期标记（在右下角画一个小点）
                            if x > cal_x + cal_w * 0.7 and y > cal_y + cal_h * 0.7:
                                dot_size = max(2, size // 16)
                                if (x - (cal_x + cal_w - dot_size))**2 + (y - (cal_y + cal_h - dot_size))**2 < (dot_size)**2:
                                    r, g, b = 66, 133, 244  # 蓝色点
            
            row.append((r, g, b))
        pixels.append(row)
    
    # 转换为 PNG 格式
    png_signature = b'\x89PNG\r\n\x1a\n'
    
    # IHDR chunk
    ihdr_data = struct.pack('>II', width, height)
    ihdr_data += b'\x08\x02'  # 8位RGB
    ihdr_data += b'\x00\x00\x00'
    ihdr_crc = zlib.crc32(b'IHDR' + ihdr_data) & 0xffffffff
    ihdr_chunk = struct.pack('>I', len(ihdr_data)) + b'IHDR' + ihdr_data + struct.pack('>I', ihdr_crc)
    
    # IDAT chunk
    image_data = b''
    for row in pixels:
        image_data += b'\x00'  # 过滤器类型：无过滤
        for r, g, b in row:
            image_data += bytes([r, g, b])
    
    compressed_data = zlib.compress(image_data)
    idat_crc = zlib.crc32(b'IDAT' + compressed_data) & 0xffffffff
    idat_chunk = struct.pack('>I', len(compressed_data)) + b'IDAT' + compressed_data + struct.pack('>I', idat_crc)
    
    # IEND chunk
    iend_crc = zlib.crc32(b'IEND') & 0xffffffff
    iend_chunk = struct.pack('>I', 0) + b'IEND' + struct.pack('>I', iend_crc)
    
    # 组合 PNG 文件
    png_data = png_signature + ihdr_chunk + idat_chunk + iend_chunk
    
    # 写入文件
    with open(filename, 'wb') as f:
        f.write(png_data)
    
    print(f"已创建: {filename} ({size}x{size})")
    return True

if __name__ == '__main__':
    print("正在生成图标文件...")
    os.makedirs('icons', exist_ok=True)
    create_minimal_png(16, 'icons/icon16.png')
    create_minimal_png(48, 'icons/icon48.png')
    create_minimal_png(128, 'icons/icon128.png')
    print("图标生成完成！")
