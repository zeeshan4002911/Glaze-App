const container = document.getElementById('flow-container');

// Pool of emojis and SVG links
const config = {
    appTitle: 'Glaze',
    mainTitle: 'Glaze',
    subTitle: 'A moment of frost, captured in motion.',
    background: 'radial-gradient(ellipse at bottom, #1B273A 0%, #091A2B 100%)',
    emojis: ['🐱'],
    svgs: [
        'svg/snowflake.svg'
    ],
    enableSvg: true,
    enableEmoji: false,
    enableSvgLayer: true,
    enableEmojiLayer: true,
    enableSvgGlow: true,
    enableEmojiGlow: false
}

function createItem() {
    const emojis = config.emojis;
    const svgs = config.svgs;;

    // Falling element creation
    let el = null, type = null;
    if (config.enableSvg && config.enableEmoji) {
        const isSvg = Math.random() > 0.5;
        type = (isSvg) ? 'svg' : 'emoji';
        el = document.createElement(isSvg ? 'img' : 'div');
    } else if (config.enableSvg) {
        type = 'svg';
        el = document.createElement('img');
    } else {
        type = 'emoji';
        el = document.createElement('div');
    }

    el.classList.add('falling-item');

    // Determine if this is a "Large Background" (e.g., 20% chance)
    const isLarge = Math.random() > 0.8;

    // Setting the varying width of the falling element
    if (type == 'svg') {
        el.src = svgs[Math.floor(Math.random() * svgs.length)];
        const baseWidth = isLarge && config.enableSvgLayer ? (Math.random() * 40 + 60)
            : (Math.random() * 20 + 20);
        el.style.width = baseWidth + 'px'
    } else {
        el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.fontSize = (Math.random() * 2 + 1) + 'rem';
    }

    // Set random horizontal position
    el.style.left = Math.random() * 100 + 'vw';
    // Set random Speed (random * range + min)
    const duration = isLarge ? (Math.random() * 5 + 10) : (Math.random() * 5 + 5);
    el.style.animationDuration = duration + 's';

    // For layering
    if ((type == 'svg' && config.enableSvgLayer) || (type == 'emoji' && config.enableEmojiLayer)) {
        el.style.zIndex = isLarge ? '1' : '10';
        // Large background items are often softer
        el.style.opacity = isLarge ? '0.4' : '0.8';
        el.style.filter = isLarge ? 'blur(2px)' : 'none';

        if ((type == 'svg' && config.enableSvgGlow && !isLarge)
            || (type == 'emoji' && config.enableEmojiGlow && !isLarge)
        ) {
            el.style.filter = 'drop-shadow(0 0 1px white)';
        }
    }

    // Remove exactly when animation finishes
    el.addEventListener('animationend', () => {
        // If the animation ends, the item MUST go.
        el.remove();
    });

    container.appendChild(el);
}

function setAppVariable() {
    const mainTitle = document.getElementById('main-title');
    const subTitle = document.getElementById('sub-title');
    const content = document.getElementsByClassName('content')?.[0];

    if (config.appTitle) document.title = config.appTitle;
    if (config.mainTitle) mainTitle.textContent = config.mainTitle;
    if (config.subTitle) subTitle.textContent = config.subTitle;
    if (config.background) content.style.background = config.background;
}

(function main() {
    setAppVariable();
    // Generate a new item every 400ms
    setInterval(createItem, 300);
}());