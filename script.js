// 添加更多动态雪花
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.textContent = '❄';
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.animationDuration = (Math.random() * 5 + 8) + 's';
    snowflake.style.animationDelay = Math.random() * 2 + 's';
    snowflake.style.fontSize = (Math.random() * 10 + 15) + 'px';
    document.querySelector('.tree-container').appendChild(snowflake);
    
    // 雪花落下后移除
    setTimeout(() => {
        snowflake.remove();
    }, 20000);
}

// 定期创建新雪花
setInterval(createSnowflake, 500);

// 装饰球点击效果
document.querySelectorAll('.ornament').forEach(ornament => {
    ornament.addEventListener('click', function() {
        this.style.transform = 'scale(1.5)';
        this.style.transition = 'transform 0.3s';
        
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
    });
    
    // 鼠标悬停效果
    ornament.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.8)';
        this.style.transition = 'box-shadow 0.3s';
    });
    
    ornament.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
    });
});

// 星星点击效果
const star = document.querySelector('.star');
star.addEventListener('click', function() {
    this.style.transform = 'translateX(-50%) scale(1.5) rotate(360deg)';
    this.style.transition = 'transform 0.5s';
    
    setTimeout(() => {
        this.style.transform = 'translateX(-50%)';
    }, 500);
});

// 添加闪烁的灯光效果
function addTwinkleLights() {
    const treeLayers = document.querySelectorAll('.tree-layer');
    treeLayers.forEach((layer, index) => {
        setInterval(() => {
            const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            layer.style.filter = `drop-shadow(0 5px 10px rgba(0, 0, 0, 0.3)) drop-shadow(0 0 ${10 + index * 5}px ${randomColor})`;
            
            setTimeout(() => {
                layer.style.filter = 'drop-shadow(0 5px 10px rgba(0, 0, 0, 0.3))';
            }, 200);
        }, 1000 + index * 200);
    });
}

// 启动闪烁灯光效果
addTwinkleLights();

// 页面加载完成后的欢迎消息
window.addEventListener('load', function() {
    console.log('🎄 圣诞树已加载完成！祝您圣诞快乐！🎄');
});

