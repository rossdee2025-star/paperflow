import React from 'react';

interface AvatarProps {
  name: string;
  gender?: string;
  size?: number;
  className?: string;
}

export default function Avatar({ name, gender = 'male', size = 64, className = '' }: AvatarProps) {
  // 生成基于姓名的随机但一致的颜色
  const getAvatarColor = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 65%, 50%)`;
  };

  // 生成头像样式
  const avatarStyle = {
    width: size,
    height: size * 1.33, // 3:4 证件照标准比例
    backgroundColor: getAvatarColor(name),
    position: 'relative' as const,
    overflow: 'hidden' as const,
  };

  // 获取姓名首字母
  const getInitials = (name: string) => {
    if (!name) return 'A';
    
    // 处理中文姓名
    if (/[\u4e00-\u9fff]/.test(name)) {
      return name.slice(0, 1); // 中文取第一个字
    }
    
    // 处理英文姓名
    const words = name.trim().split(' ');
    if (words.length >= 2) {
      return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div 
      className={`rounded border overflow-hidden ${className}`}
      style={avatarStyle}
    >
      {/* 背景渐变 */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${getAvatarColor(name)} 0%, ${getAvatarColor(name + '2')} 100%)`,
        }}
      />
      
      {/* 人物轮廓 */}
      <div className="absolute inset-0 flex items-end justify-center">
        {/* 头部圆形 */}
        <div 
          className="absolute bg-white bg-opacity-90 rounded-full"
          style={{
            width: size * 0.4,
            height: size * 0.4,
            top: size * 0.15,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        />
        
        {/* 肩膀部分 */}
        <div 
          className="bg-white bg-opacity-80 rounded-t-full"
          style={{
            width: size * 0.8,
            height: size * 0.4,
            marginBottom: -size * 0.1,
          }}
        />
      </div>
      
      {/* 文字初始值 */}
      <div 
        className="absolute inset-0 flex items-center justify-center text-white font-bold"
        style={{
          fontSize: size * 0.25,
          textShadow: '0 1px 2px rgba(0,0,0,0.3)',
        }}
      >
        {getInitials(name)}
      </div>
      
      {/* 证件照边框效果 */}
      <div 
        className="absolute inset-0 border-2 border-gray-300"
        style={{
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.2)',
        }}
      />
    </div>
  );
}