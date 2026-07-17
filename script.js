/* ===================================
   WebCraft — Interactive JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // ===== MOBILE NAV TOGGLE =====
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // ===== TYPING ANIMATION =====
    const typingCode = document.getElementById('typing-code');
    const codeLines = [
        { text: '<!-- My First Web Page -->', cls: 'comment' },
        { text: '<!DOCTYPE html>', cls: 'tag' },
        { text: '<html lang="en">', cls: 'tag' },
        { text: '  <head>', cls: 'tag' },
        { text: '    <title>Hello!</title>', cls: 'tag' },
        { text: '  </head>', cls: 'tag' },
        { text: '  <body>', cls: 'tag' },
        { text: '    <h1>Welcome 🚀</h1>', cls: 'tag' },
        { text: '    <p>I built this!</p>', cls: 'tag' },
        { text: '  </body>', cls: 'tag' },
        { text: '</html>', cls: 'tag' },
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let currentLine = '';

    function getColoredChar(line, char) {
        // Simple syntax highlighting
        if (line.cls === 'comment') return `<span class="comment">${escapeHtml(char)}</span>`;
        if (char === '<' || char === '>' || char === '/') return `<span class="bracket">${escapeHtml(char)}</span>`;
        return `<span class="tag">${escapeHtml(char)}</span>`;
    }

    function escapeHtml(text) {
        const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

    function typeWriter() {
        if (lineIndex >= codeLines.length) {
            // Restart after a pause
            setTimeout(() => {
                typingCode.innerHTML = '';
                lineIndex = 0;
                charIndex = 0;
                currentLine = '';
                typeWriter();
            }, 3000);
            return;
        }

        const line = codeLines[lineIndex];

        if (charIndex < line.text.length) {
            currentLine += escapeHtml(line.text[charIndex]);
            
            // Build the display
            let display = '';
            // Add completed lines
            for (let i = 0; i < lineIndex; i++) {
                display += `<span class="${codeLines[i].cls}">${escapeHtml(codeLines[i].text)}</span>\n`;
            }
            // Add current line with cursor
            display += `<span class="${line.cls}">${currentLine}</span><span class="typing-cursor"></span>`;
            
            typingCode.innerHTML = display;
            charIndex++;
            setTimeout(typeWriter, 35 + Math.random() * 30);
        } else {
            currentLine = '';
            charIndex = 0;
            lineIndex++;
            setTimeout(typeWriter, 200);
        }
    }

    setTimeout(typeWriter, 1000);

    // ===== SCROLL REVEAL ANIMATION =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll('.roadmap-step, .concept-card, .cheat-card, .resource-card').forEach(el => {
        observer.observe(el);
    });

    // ===== EVENT DEMO — Click Counter =====
    const eventBtn = document.getElementById('event-demo-btn');
    const clickCount = document.getElementById('click-count');
    const rippleContainer = document.getElementById('event-ripple');
    let count = 0;

    if (eventBtn) {
        eventBtn.addEventListener('click', (e) => {
            count++;
            clickCount.textContent = count;
            
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.classList.add('event-ripple');
            const rect = rippleContainer.getBoundingClientRect();
            const btnRect = eventBtn.getBoundingClientRect();
            ripple.style.left = (btnRect.left - rect.left + btnRect.width / 2 - 20) + 'px';
            ripple.style.top = (btnRect.top - rect.top + btnRect.height / 2 - 20) + 'px';
            rippleContainer.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 800);
        });
    }

    // ===== FLEXBOX DEMO =====
    const flexContainer = document.getElementById('flex-demo-container');
    const flexBtns = document.querySelectorAll('.flex-ctrl-btn');

    flexBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            flexBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (flexContainer) {
                flexContainer.style.justifyContent = btn.dataset.justify;
            }
        });
    });

    // ===== PLAYGROUND — CODE EDITOR =====
    const tabs = document.querySelectorAll('.tab-btn');
    const editors = {
        html: document.getElementById('editor-html'),
        css: document.getElementById('editor-css'),
        js: document.getElementById('editor-js')
    };
    const runBtn = document.getElementById('run-btn');
    const previewFrame = document.getElementById('preview-frame');

    // Tab switching
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            if (!target) return;
            
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            Object.values(editors).forEach(e => { if (e) e.classList.remove('active'); });
            if (editors[target]) editors[target].classList.add('active');
        });
    });

    // Run code
    function runCode() {
        const htmlCode = document.getElementById('code-html')?.value || '';
        const cssCode = document.getElementById('code-css')?.value || '';
        const jsCode = document.getElementById('code-js')?.value || '';

        const output = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body { 
                        display: flex; 
                        align-items: center; 
                        justify-content: center; 
                        min-height: 100vh;
                        font-family: 'Inter', system-ui, sans-serif;
                        background: #f8f9fc;
                        padding: 1rem;
                    }
                    ${cssCode}
                </style>
            </head>
            <body>
                ${htmlCode}
                <script>${jsCode}<\/script>
            </body>
            </html>
        `;

        if (previewFrame) {
            const blob = new Blob([output], { type: 'text/html' });
            previewFrame.src = URL.createObjectURL(blob);
        }
    }

    if (runBtn) {
        runBtn.addEventListener('click', runCode);
    }

    // Auto-run on first load
    setTimeout(runCode, 500);

    // ===== TAB KEY SUPPORT IN EDITORS =====
    document.querySelectorAll('.code-editor').forEach(editor => {
        editor.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = editor.selectionStart;
                const end = editor.selectionEnd;
                editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
                editor.selectionStart = editor.selectionEnd = start + 2;
            }
        });
    });

    // ===== SMOOTH SCROLL FOR NAV LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});
