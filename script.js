// ============================================
// BRUTALIST PORTFOLIO - INTERACTIONS
// Minimal JavaScript for smooth interactions
// ============================================

// Set current year in footer
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll indicator click handler
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
        const gallery = document.getElementById('gallery');
        if (gallery) {
            gallery.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Add subtle parallax effect to landing section (optional)
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    const landing = document.querySelector('.landing');
    
    if (landing && currentScroll < window.innerHeight) {
        const parallax = currentScroll * 0.5;
        landing.style.transform = `translateY(${parallax}px)`;
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations (optional)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe gallery items for fade-in effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// Observe about and contact sections
document.querySelectorAll('.about-content, .contact-links').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// Add random rotation to gallery items on load (for chaotic feel)
document.querySelectorAll('.gallery-item').forEach((item, index) => {
    const randomRotate = (Math.random() - 0.5) * 2; // -1 to 1 degrees
    item.style.transform = `rotate(${randomRotate}deg)`;
    
    // Reset on hover
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) rotate(0.5deg)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = `rotate(${randomRotate}deg)`;
    });
});

// Prevent default smooth scroll on mobile for better performance
if (window.innerWidth <= 768) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// Add cursor trail effect (optional, for extra chaos)
let cursorTrail = [];
const maxTrailLength = 5;

document.addEventListener('mousemove', function(e) {
    // Only on desktop
    if (window.innerWidth > 768) {
        cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
        
        if (cursorTrail.length > maxTrailLength) {
            cursorTrail.shift();
        }
        
        // Remove old trail points
        cursorTrail = cursorTrail.filter(point => Date.now() - point.time < 200);
    }
});

// ============================================
// LIGHTBOX FUNCTIONALITY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (!lightbox || !lightboxImage) return; // Exit if elements don't exist

    // Close lightbox function
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Open lightbox when gallery item is clicked
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const img = this.querySelector('img');
            const title = this.querySelector('.gallery-title');
            
            if (img) {
                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt;
                lightboxTitle.textContent = title ? title.textContent : img.alt;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });

    // Close on X button click
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    // Close on background click (but not on image or title click)
    lightbox.addEventListener('click', function(e) {
        // Close if clicking directly on the lightbox background (not on image or title)
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
});

// ============================================
// HAMBURGER MENU FUNCTIONALITY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerToggle = document.querySelector('.hamburger-toggle');
    const menuOverlay = document.querySelector('.menu-overlay');
    const menuLinks = document.querySelectorAll('.menu-link');

    if (hamburgerToggle && menuOverlay) {
        // Toggle menu
        hamburgerToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            menuOverlay.classList.toggle('active');
            document.body.style.overflow = menuOverlay.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburgerToggle.classList.remove('active');
                menuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        menuOverlay.addEventListener('click', function(e) {
            if (e.target === menuOverlay) {
                hamburgerToggle.classList.remove('active');
                menuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Close menu on ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && menuOverlay.classList.contains('active')) {
                hamburgerToggle.classList.remove('active');
                menuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// ============================================
// COLOR SWITCH FUNCTIONALITY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const colorSwitch = document.querySelector('.color-switch');
    let currentTheme = 1;
    const maxThemes = 5;

    if (colorSwitch) {
        // Remove any existing theme classes
        document.body.className = document.body.className.replace(/color-theme-\d+/g, '');

        colorSwitch.addEventListener('click', function() {
            // Remove current theme
            document.body.classList.remove(`color-theme-${currentTheme}`);
            
            // Cycle to next theme
            currentTheme = (currentTheme % maxThemes) + 1;
            
            // Add new theme
            document.body.classList.add(`color-theme-${currentTheme}`);
            
            // Add a quick animation effect
            this.style.transform = 'scale(1.2) rotate(360deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    }
});

// ============================================
// MUSIC PLAYER FUNCTIONALITY
// ============================================
let musicPlayer = null;
let isMusicPlaying = false;
let apiReady = false;

// Load YouTube IFrame API
function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) {
        apiReady = true;
        initializePlayer();
        return;
    }
    
    if (!window.onYouTubeIframeAPIReady) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
}

// YouTube API ready callback
window.onYouTubeIframeAPIReady = function() {
    apiReady = true;
    console.log('YouTube API loaded');
    initializePlayer();
};

function initializePlayer() {
    const youtubePlayerDiv = document.getElementById('youtube-player');
    if (!youtubePlayerDiv || musicPlayer) return;
    
    try {
        musicPlayer = new YT.Player('youtube-player', {
            videoId: '61jX9QcRqQc',
            playerVars: {
                'autoplay': 0,
                'loop': 1,
                'playlist': '61jX9QcRqQc',
                'controls': 0,
                'modestbranding': 1,
                'rel': 0,
                'iv_load_policy': 3,
                'enablejsapi': 1
            },
            events: {
                'onReady': onPlayerReady,
                'onStateChange': onPlayerStateChange,
                'onError': onPlayerError
            }
        });
    } catch (error) {
        console.error('Error initializing YouTube player:', error);
    }
}

function onPlayerReady(event) {
    console.log('Music player ready');
    const musicToggle = document.querySelector('.music-toggle');
    if (musicToggle) {
        musicToggle.style.opacity = '1';
    }
}

function onPlayerError(event) {
    console.error('YouTube player error:', event.data);
}

function onPlayerStateChange(event) {
    const musicToggle = document.querySelector('.music-toggle');
    if (event.data === YT.PlayerState.PLAYING) {
        isMusicPlaying = true;
        if (musicToggle) {
            musicToggle.classList.add('playing');
        }
    } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
        isMusicPlaying = false;
        if (musicToggle) {
            musicToggle.classList.remove('playing');
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadYouTubeAPI();
    
    const musicToggle = document.querySelector('.music-toggle');
    
    if (musicToggle) {
        // Retry initialization if API loads after DOM
        let retryCount = 0;
        const maxRetries = 10;
        const retryInterval = setInterval(() => {
            if (apiReady && !musicPlayer) {
                initializePlayer();
            }
            retryCount++;
            if (retryCount >= maxRetries || musicPlayer) {
                clearInterval(retryInterval);
            }
        }, 500);
        
        musicToggle.addEventListener('click', function() {
            if (!musicPlayer) {
                // Try to initialize if API is ready
                if (apiReady && window.YT && window.YT.Player) {
                    initializePlayer();
                    setTimeout(() => {
                        if (musicPlayer) {
                            musicPlayer.playVideo();
                            this.classList.add('playing');
                        } else {
                            alert('Music player is still loading... Please try again in a moment.');
                        }
                    }, 500);
                } else {
                    alert('Music player is loading... Please wait for the YouTube API to load.');
                }
                return;
            }

            try {
                if (isMusicPlaying) {
                    musicPlayer.pauseVideo();
                    this.classList.remove('playing');
                } else {
                    musicPlayer.playVideo();
                    this.classList.add('playing');
                }
            } catch (error) {
                console.error('Error toggling music:', error);
                alert('Error controlling music player. Please refresh the page.');
            }
        });
    }
});

// ============================================
// IMAGE PROTECTION - PREVENT DOWNLOAD & SCREENSHOTS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Disable right-click context menu
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });

    // Disable drag and drop on images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('dragstart', function(e) {
            e.preventDefault();
            return false;
        });
        
        img.setAttribute('draggable', 'false');
        img.style.userSelect = 'none';
        img.style.webkitUserSelect = 'none';
        img.style.mozUserSelect = 'none';
        img.style.msUserSelect = 'none';
    });

    // Disable text and image selection
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });

    // Disable keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Disable F12 (Developer Tools)
        if (e.key === 'F12') {
            e.preventDefault();
            return false;
        }
        
        // Disable Ctrl+Shift+I (Developer Tools)
        if (e.ctrlKey && e.shiftKey && e.key === 'I') {
            e.preventDefault();
            return false;
        }
        
        // Disable Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.key === 'J') {
            e.preventDefault();
            return false;
        }
        
        // Disable Ctrl+Shift+C (Inspect Element)
        if (e.ctrlKey && e.shiftKey && e.key === 'C') {
            e.preventDefault();
            return false;
        }
        
        // Disable Ctrl+U (View Source)
        if (e.ctrlKey && e.key === 'u') {
            e.preventDefault();
            return false;
        }
        
        // Disable Ctrl+S (Save Page)
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            return false;
        }
        
        // Disable Ctrl+P (Print)
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            return false;
        }
        
        // Disable Print Screen (Windows)
        if (e.key === 'PrintScreen') {
            e.preventDefault();
            return false;
        }
        
        // Disable Alt+Print Screen
        if (e.altKey && e.key === 'PrintScreen') {
            e.preventDefault();
            return false;
        }
    });

    // Disable copy
    document.addEventListener('copy', function(e) {
        e.clipboardData.setData('text/plain', '');
        e.preventDefault();
        return false;
    });

    // Disable cut
    document.addEventListener('cut', function(e) {
        e.clipboardData.setData('text/plain', '');
        e.preventDefault();
        return false;
    });

    // Disable paste
    document.addEventListener('paste', function(e) {
        e.preventDefault();
        return false;
    });

    // Add watermark overlay on images
    document.querySelectorAll('.gallery-item img, .gallery-banner img, .blood-splash-image').forEach(img => {
        img.addEventListener('load', function() {
            const watermark = document.createElement('div');
            watermark.className = 'image-watermark';
            watermark.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 9999;
                background: repeating-linear-gradient(
                    45deg,
                    transparent,
                    transparent 10px,
                    rgba(255, 0, 0, 0.03) 10px,
                    rgba(255, 0, 0, 0.03) 20px
                );
            `;
            
            const parent = img.parentElement;
            if (parent && parent.style.position !== 'absolute' && parent.style.position !== 'relative') {
                parent.style.position = 'relative';
            }
            parent.appendChild(watermark);
        });
    });

    // Prevent image saving via browser dev tools
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'src') {
                const img = mutation.target;
                if (img.tagName === 'IMG') {
                    img.setAttribute('oncontextmenu', 'return false;');
                    img.setAttribute('ondragstart', 'return false;');
                }
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        observer.observe(img, { attributes: true });
    });
});

// Enhanced screenshot protection
let screenshotAttempts = 0;
const maxAttempts = 3;
let lastVisibilityChange = Date.now();
let visibilityChangeCount = 0;

// Function to show sexyyy1.png overlay on screenshot attempt
function showScreenshotError() {
    // Create overlay if it doesn't exist
    let overlay = document.getElementById('screenshot-protection-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'screenshot-protection-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: #000;
            z-index: 999999;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            padding: 0;
            box-sizing: border-box;
        `;
        
        // Create image element
        const errorImage = document.createElement('img');
        errorImage.src = 'SANCHI/sexyyy1.png';
        errorImage.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: contain;
            object-position: center;
        `;
        errorImage.alt = 'Screenshot protection active';
        overlay.appendChild(errorImage);
        
        document.body.appendChild(overlay);
    }
    
    overlay.style.display = 'flex';
    
    // Hide after 10 seconds
    setTimeout(() => {
        if (overlay) {
            overlay.style.display = 'none';
        }
    }, 10000);
}

// Detect window blur (might indicate screenshot tool)
window.addEventListener('blur', function() {
    screenshotAttempts++;
    if (screenshotAttempts >= maxAttempts) {
        showScreenshotError();
        screenshotAttempts = 0;
    }
});

// Reset attempts on focus
window.addEventListener('focus', function() {
    screenshotAttempts = 0;
});

// Track key states for Win + Shift + S detection
let keyStates = {
    winKey: false,
    shiftKey: false,
    sKey: false
};

// Disable Print Screen (additional protection)
document.addEventListener('keydown', function(e) {
    // Windows Print Screen
    if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        try {
            navigator.clipboard.writeText('');
        } catch (err) {}
        showScreenshotError();
        return false;
    }
    
    // Mac Screenshot shortcuts (Cmd + Shift + 3/4/5)
    if (e.metaKey && e.shiftKey && (e.key === '3' || e.key === '4' || e.key === '5')) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        showScreenshotError();
        return false;
    }
    
    // Mac Cmd + Shift + 4 (area screenshot)
    if (e.metaKey && e.shiftKey && e.key === '4') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        showScreenshotError();
        return false;
    }
    
    // Track Windows key (Meta key on Windows, or OS key)
    if (e.key === 'Meta' || e.key === 'OS' || e.code === 'MetaLeft' || e.code === 'MetaRight' || e.code === 'OSLeft' || e.code === 'OSRight') {
        keyStates.winKey = true;
    }
    
    // Track Shift key
    if (e.key === 'Shift' || e.shiftKey) {
        keyStates.shiftKey = true;
    }
    
    // Track S key
    if (e.key === 'S' || e.key === 's') {
        keyStates.sKey = true;
        
        // Check for Win + Shift + S combination
        if (keyStates.winKey && keyStates.shiftKey) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            showScreenshotError();
            keyStates = { winKey: false, shiftKey: false, sKey: false };
            return false;
        }
    }
    
    // Alternative detection: Check if all modifiers are pressed
    if (e.shiftKey && (e.metaKey || e.getModifierState('Meta') || e.getModifierState('OS'))) {
        if (e.key === 'S' || e.key === 's') {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            showScreenshotError();
            return false;
        }
    }
    
    // Android screenshot detection (Volume Down + Power)
    // iOS screenshot detection (Home + Power or Volume Up + Side Button)
    // These are harder to detect, but we can monitor for rapid visibility changes
});

// Mobile screenshot detection via visibility API
document.addEventListener('visibilitychange', function() {
    const now = Date.now();
    const timeSinceLastChange = now - lastVisibilityChange;
    
    // If visibility changes rapidly (within 500ms), might be a screenshot
    if (timeSinceLastChange < 500) {
        visibilityChangeCount++;
        if (visibilityChangeCount >= 2) {
            showScreenshotError();
            visibilityChangeCount = 0;
        }
    } else {
        visibilityChangeCount = 0;
    }
    
    lastVisibilityChange = now;
    
    // If page becomes hidden, might indicate screenshot tool
    if (document.hidden) {
        screenshotAttempts++;
        if (screenshotAttempts >= maxAttempts) {
            showScreenshotError();
            screenshotAttempts = 0;
        }
    }
});

// Detect page unload (might indicate screenshot tool closing)
window.addEventListener('beforeunload', function(e) {
    // This can help detect some screenshot tools
    showScreenshotError();
});

// Monitor for rapid focus/blur events (indicates screenshot tools)
let focusBlurCount = 0;
let lastFocusBlurTime = Date.now();

window.addEventListener('focus', function() {
    const now = Date.now();
    if (now - lastFocusBlurTime < 300) {
        focusBlurCount++;
        if (focusBlurCount >= 3) {
            showScreenshotError();
            focusBlurCount = 0;
        }
    } else {
        focusBlurCount = 0;
    }
    lastFocusBlurTime = now;
});

// CSS-based protection: Add overlay to prevent screenshots
document.addEventListener('DOMContentLoaded', function() {
    // Add CSS to prevent screenshots using user-select and pointer-events
    const style = document.createElement('style');
    style.textContent = `
        * {
            -webkit-user-select: none !important;
            -moz-user-select: none !important;
            -ms-user-select: none !important;
            user-select: none !important;
            -webkit-touch-callout: none !important;
        }
        
        img {
            -webkit-user-drag: none !important;
            -khtml-user-drag: none !important;
            -moz-user-drag: none !important;
            -o-user-drag: none !important;
            user-drag: none !important;
            pointer-events: auto !important;
        }
        
        /* Prevent screenshot on some browsers */
        body {
            -webkit-tap-highlight-color: transparent;
        }
    `;
    document.head.appendChild(style);
    
    // Add invisible overlay that triggers on screenshot attempts
    const screenshotProtection = document.createElement('div');
    screenshotProtection.id = 'screenshot-protection-layer';
    screenshotProtection.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        z-index: 999998;
        pointer-events: none;
        background: transparent;
        opacity: 0;
    `;
    document.body.appendChild(screenshotProtection);
});

// Reset key states on keyup and additional detection
document.addEventListener('keyup', function(e) {
    // Reset key states
    if (e.key === 'Meta' || e.key === 'OS' || e.code === 'MetaLeft' || e.code === 'MetaRight' || e.code === 'OSLeft' || e.code === 'OSRight') {
        keyStates.winKey = false;
    }
    if (e.key === 'Shift') {
        keyStates.shiftKey = false;
    }
    if (e.key === 'S' || e.key === 's') {
        keyStates.sKey = false;
    }
    
    // Print Screen detection on keyup
    if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        try {
            navigator.clipboard.writeText('');
        } catch (err) {}
        showScreenshotError();
    }
    
    // Additional Win + Shift + S detection on keyup
    if (e.key === 'S' || e.key === 's') {
        const isWindowsKey = e.metaKey || (navigator.platform.includes('Win') && (e.getModifierState('Meta') || e.getModifierState('OS')));
        if (isWindowsKey && e.shiftKey) {
            e.preventDefault();
            e.stopPropagation();
            showScreenshotError();
        }
    }
});

// Detect if dev tools are opened
let devtools = {open: false, orientation: null};
const threshold = 160;

setInterval(function() {
    if (window.outerHeight - window.innerHeight > threshold || 
        window.outerWidth - window.innerWidth > threshold) {
        if (!devtools.open) {
            devtools.open = true;
            document.body.style.display = 'none';
            setTimeout(() => {
                document.body.style.display = '';
                alert('Developer tools detected. Please respect the artist\'s work.');
            }, 1000);
        }
    } else {
        devtools.open = false;
    }
}, 500);

// Add visible watermark overlay
document.addEventListener('DOMContentLoaded', function() {
    const watermark = document.createElement('div');
    watermark.id = 'global-watermark';
    watermark.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 99999;
        background-image: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(255, 0, 0, 0.02) 2px,
            rgba(255, 0, 0, 0.02) 4px
        );
        background-size: 100% 100%;
        mix-blend-mode: overlay;
    `;
    document.body.appendChild(watermark);
    
    // Add text watermark
    const textWatermark = document.createElement('div');
    textWatermark.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(-45deg);
        font-family: Arial, sans-serif;
        font-size: 4rem;
        color: rgba(255, 0, 0, 0.05);
        pointer-events: none;
        z-index: 99998;
        white-space: nowrap;
        user-select: none;
    `;
    textWatermark.textContent = '33s0t3rror11smee DESIGNING THE WORLD - PROTECTED';
    document.body.appendChild(textWatermark);
});

// Load txt.txt background
document.addEventListener('DOMContentLoaded', function() {
    const txtBackgrounds = document.querySelectorAll('.txt-background');
    if (txtBackgrounds.length > 0) {
        fetch('txt.txt')
            .then(response => response.text())
            .then(text => {
                txtBackgrounds.forEach(element => {
                    element.textContent = text;
                });
            })
            .catch(error => {
                console.error('Error loading txt.txt:', error);
            });
    }
});

// Console message for developers
console.log('%c DIRTY COLLAGES & CHEAP DREAMS ', 'background: #000; color: #f5f1e8; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Built with raw HTML, CSS, and a bit of JavaScript. No frameworks. No bullshit. ', 'color: #666; font-size: 12px;');
console.log('%c Image protection is active. Please respect the artist\'s work. ', 'color: #ff0000; font-size: 12px; font-weight: bold;');

