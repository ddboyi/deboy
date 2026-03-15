// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏平滑滚动
    const navLinks = document.querySelectorAll('.menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 关闭移动端菜单
            document.querySelector('.menu').classList.remove('active');
            
            // 获取目标区域的ID
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // 平滑滚动到目标区域
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 移动端菜单切换
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    
    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
    });
    
    // 回到顶部按钮
    const backToTopButton = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // GSAP动画效果
    // Hero区域动画
    gsap.from('.hero-title', {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.2
    });
    
    gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.5
    });
    
    gsap.from('.hero .btn', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.8
    });
    
    // 初始化所有元素为可见状态，移除滚动触发的动画
    const workItems = document.querySelectorAll('.work-item');
    const sectionTitles = document.querySelectorAll('.section-title');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // 确保所有作品项正常显示
    workItems.forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
        item.classList.add('animated');
    });
    
    // 确保所有标题正常显示
    sectionTitles.forEach(title => {
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
        title.classList.add('animated');
    });
    
    // 确保所有时间线项正常显示
    timelineItems.forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
        item.classList.add('animated');
    });
    
    // 确保所有技能条正常显示
    skillBars.forEach(bar => {
        bar.style.opacity = '1';
        bar.classList.add('animated');
    });
    
    // 点击页面任意位置触发emoji交互动画
    document.addEventListener('click', function(e) {
        // 排除导航栏、按钮等交互元素
        if (!e.target.closest('.navbar') && 
            !e.target.closest('.btn') && 
            !e.target.closest('.btn-view') && 
            !e.target.closest('.back-to-top') && 
            !e.target.closest('.menu-toggle') && 
            !e.target.closest('.social-link')) {
            
            // 创建emoji元素
            const emoji = document.createElement('div');
            emoji.textContent = getRandomEmoji();
            emoji.style.position = 'absolute';
            emoji.style.left = e.clientX + 'px';
            emoji.style.top = e.clientY + 'px';
            emoji.style.fontSize = '24px';
            emoji.style.pointerEvents = 'none';
            emoji.style.zIndex = '9999';
            document.body.appendChild(emoji);
            
            // 添加动画
            gsap.to(emoji, {
                y: '-=100',
                opacity: 0,
                duration: 1.5,
                ease: 'power1.out',
                onComplete: function() {
                    document.body.removeChild(emoji);
                }
            });
        }
    });
    
    // 随机emoji函数
    function getRandomEmoji() {
        const emojis = ['✨', '🎨', '💡', '🌟', '💫', '🎯', '🎭', '📸', '🎬', '🖌️'];
        return emojis[Math.floor(Math.random() * emojis.length)];
    }
    
    // 图片懒加载 - 简化实现，确保图片正常加载
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    // 直接加载所有图片，避免懒加载可能导致的问题
    lazyImages.forEach(img => {
        // 确保图片有正确的src属性
        if (img.getAttribute('src')) {
            // 图片已经有src，确保它能正常加载
            img.onload = function() {
                img.style.opacity = '1';
            };
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
        }
    });
    
    // 确保所有图片占位符正常显示
    const imagePlaceholders = document.querySelectorAll('.image-placeholder');
    imagePlaceholders.forEach(placeholder => {
        placeholder.style.display = 'block';
    });
});