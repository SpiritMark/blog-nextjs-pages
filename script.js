// 移动端菜单切换
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuButton.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fas fa-bars text-xl';
            } else {
                icon.className = 'fas fa-times text-xl';
            }
        });
    }

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // 导航栏高度调整
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // 关闭移动端菜单
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    const icon = mobileMenuButton.querySelector('i');
                    icon.className = 'fas fa-bars text-xl';
                }
            }
        });
    });

    // 导航栏背景透明度处理
    const nav = document.querySelector('nav');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            nav.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
            nav.style.backdropFilter = 'blur(20px)';
        } else {
            nav.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            nav.style.backdropFilter = 'blur(10px)';
        }
        
        // 导航栏隐藏/显示
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });

    // 打字机效果
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        setTimeout(type, 1000); // 延迟开始
    }

    // 启动打字机效果
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
        const originalText = typewriterElement.textContent;
        typeWriter(typewriterElement, originalText, 80);
    }

    // 技能卡片悬停效果
    const skillCards = document.querySelectorAll('.glass');
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotateY(5deg)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotateY(0deg)';
        });
    });

    // 粒子效果背景
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'fixed w-1 h-1 bg-primary rounded-full opacity-50 pointer-events-none z-0';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        
        document.body.appendChild(particle);
        
        const duration = Math.random() * 3000 + 2000;
        const drift = (Math.random() - 0.5) * 100;
        
        particle.animate([
            {
                transform: `translateY(0px) translateX(0px)`,
                opacity: 0.5
            },
            {
                transform: `translateY(-${window.innerHeight + 100}px) translateX(${drift}px)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: 'linear'
        }).onfinish = () => {
            particle.remove();
        };
    }

    // 定期创建粒子
    setInterval(createParticle, 300);

    // 鼠标跟踪光标效果
    const cursor = document.createElement('div');
    cursor.className = 'fixed w-4 h-4 bg-primary rounded-full opacity-50 pointer-events-none z-50 mix-blend-difference';
    cursor.style.transform = 'translate(-50%, -50%)';
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // 滚动动画观察器
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 为所有section添加滚动动画
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // 表单提交处理
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // 显示提交状态
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = '发送中...';
            submitButton.disabled = true;
            submitButton.style.opacity = '0.7';
            
            // 模拟发送过程
            setTimeout(() => {
                submitButton.textContent = '发送成功！';
                submitButton.style.background = 'linear-gradient(to right, #10b981, #059669)';
                
                // 重置表单
                this.reset();
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.opacity = '1';
                    submitButton.style.background = '';
                }, 2000);
            }, 1500);
        });
    }

    // 代码语法高亮效果（模拟）
    function addCodeHighlight() {
        const codeBlocks = document.querySelectorAll('.code-highlight');
        codeBlocks.forEach(block => {
            const code = block.textContent;
            // 简单的语法高亮
            const highlighted = code
                .replace(/(function|const|let|var|return|if|else|for|while)/g, '<span class="text-purple-400">$1</span>')
                .replace(/('[^']*'|"[^"]*")/g, '<span class="text-green-400">$1</span>')
                .replace(/(\d+)/g, '<span class="text-yellow-400">$1</span>')
                .replace(/(\/\/.*$)/gm, '<span class="text-gray-500">$1</span>');
            
            block.innerHTML = highlighted;
        });
    }
    
    addCodeHighlight();

    // 暗色主题切换（可选功能）
    function createThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.className = 'fixed bottom-6 right-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 z-40';
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('light-theme');
            const icon = this.querySelector('i');
            if (document.body.classList.contains('light-theme')) {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        });
        
        document.body.appendChild(themeToggle);
    }
    
    // createThemeToggle(); // 可选启用

    // 回到顶部按钮
    const backToTop = document.createElement('button');
    backToTop.className = 'fixed bottom-6 left-6 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white opacity-0 hover:scale-110 transition-all duration-300 z-40';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.pointerEvents = 'auto';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.pointerEvents = 'none';
        }
    });
});

// 博客文章页面打开函数
function openBlogPost(postId) {
    // 根据不同的文章ID打开对应页面
    const posts = {
        'react-hooks': 'blog-react-hooks.html',
        'nodejs-performance': 'blog-nodejs-performance.html',
        'ai-coding': 'blog-ai-coding.html'
    };
    
    if (posts[postId]) {
        window.open(posts[postId], '_blank');
    }
}

// 代码复制功能
function copyCode(button) {
    const codeBlock = button.nextElementSibling;
    const code = codeBlock.textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        button.textContent = '已复制!';
        button.style.background = '#10b981';
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-copy mr-2"></i>复制代码';
            button.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('复制失败:', err);
    });
}

// 加载更多文章功能
function loadMorePosts() {
    // 模拟加载更多文章
    const blogSection = document.querySelector('#blog .grid');
    const loadingIndicator = document.createElement('div');
    loadingIndicator.className = 'col-span-full text-center py-8';
    loadingIndicator.innerHTML = '<i class="fas fa-spinner fa-spin text-2xl text-primary"></i>';
    
    blogSection.appendChild(loadingIndicator);
    
    setTimeout(() => {
        loadingIndicator.remove();
        // 这里可以添加更多博客文章卡片
        console.log('加载了更多文章');
    }, 1500);
}

// 点赞功能
function likePost(button) {
    const heartIcon = button.querySelector('i');
    const countSpan = button.querySelector('span');
    let count = parseInt(countSpan.textContent);
    
    if (heartIcon.classList.contains('far')) {
        // 点赞
        heartIcon.className = 'fas fa-heart mr-1 text-red-500';
        count++;
        button.style.transform = 'scale(1.1)';
    } else {
        // 取消点赞
        heartIcon.className = 'far fa-heart mr-1';
        count--;
        button.style.transform = 'scale(1)';
    }
    
    countSpan.textContent = count;
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

// 分享功能
function sharePost(url, title) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        }).catch(console.error);
    } else {
        // 备用分享方式
        const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        window.open(shareUrl, '_blank');
    }
}

// 评论功能
function toggleComments(articleId) {
    const commentsSection = document.getElementById(`comments-${articleId}`);
    if (commentsSection) {
        commentsSection.classList.toggle('hidden');
    }
}

// 添加评论
function addComment(articleId, form) {
    const commentText = form.querySelector('textarea').value.trim();
    const authorName = form.querySelector('input[name="author"]').value.trim() || '匿名用户';
    
    if (!commentText) return;
    
    const commentsContainer = document.getElementById(`comments-list-${articleId}`);
    const commentElement = document.createElement('div');
    commentElement.className = 'glass p-4 rounded-lg mb-4';
    commentElement.innerHTML = `
        <div class="flex items-center mb-2">
            <div class="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                ${authorName.charAt(0).toUpperCase()}
            </div>
            <div>
                <div class="font-semibold text-white">${authorName}</div>
                <div class="text-xs text-gray-400">${new Date().toLocaleString('zh-CN')}</div>
            </div>
        </div>
        <p class="text-gray-300">${commentText}</p>
    `;
    
    commentsContainer.insertBefore(commentElement, commentsContainer.firstChild);
    form.reset();
    
    // 动画效果
    commentElement.style.opacity = '0';
    commentElement.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        commentElement.style.transition = 'all 0.3s ease';
        commentElement.style.opacity = '1';
        commentElement.style.transform = 'translateY(0)';
    }, 100);
}

// 搜索功能
function searchPosts(query) {
    const posts = document.querySelectorAll('#blog article');
    const searchQuery = query.toLowerCase();
    
    posts.forEach(post => {
        const title = post.querySelector('h3').textContent.toLowerCase();
        const content = post.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchQuery) || content.includes(searchQuery)) {
            post.style.display = 'block';
            post.style.animation = 'fadeIn 0.3s ease';
        } else {
            post.style.display = 'none';
        }
    });
}

// 标签筛选
function filterByTag(tag) {
    const posts = document.querySelectorAll('#blog article');
    
    posts.forEach(post => {
        const tags = post.querySelectorAll('.tag');
        const hasTag = Array.from(tags).some(tagElement => 
            tagElement.textContent.toLowerCase() === tag.toLowerCase()
        );
        
        if (tag === 'all' || hasTag) {
            post.style.display = 'block';
            post.style.animation = 'fadeIn 0.3s ease';
        } else {
            post.style.display = 'none';
        }
    });
}
