// Supabase Configuration
const SUPABASE_URL = 'https://ejjmmynjmyvclqbyhnfs.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVqam1teW5qbXl2Y2xxYnlobmZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMzc5MTMsImV4cCI6MjA3NDkxMzkxM30.hW3iA5ppJvrr5tFvJlafIAZto2BsMdu9EURkR1sDXWU';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log('Supabase initialized:', supabase);
console.log('Supabase URL:', SUPABASE_URL);

// DOM Elements
const signupForm = document.getElementById('signupForm');
const messageDiv = document.getElementById('message');
const ctaButton = document.querySelector('.cta-button');

// Form submission handler
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    console.log('Form submitted!');
    
    const formData = new FormData(signupForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const location = formData.get('location');
    
    console.log('Form data:', { name, email, location });
    
    // Validate inputs
    if (!name || !email || !location) {
        showMessage('Please fill in all fields.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Show loading state
    setLoadingState(true);
    console.log('Starting Supabase insert...');
    
    try {
        // Insert data into Supabase
        const { data, error } = await supabase
            .from('leads')
            .insert([
                {
                    name: name,
                    email: email,
                    location: location,
                    created_at: new Date().toISOString()
                }
            ]);
        
        if (error) {
            throw error;
        }
        
        console.log('Lead saved successfully:', data);
        
        // Success
        showMessage('Success! Redirecting to your FREE workout program...', 'success');
        signupForm.reset();
        
        // Redirect to appropriate program based on location
        setTimeout(() => {
            let redirectUrl;
            switch(location) {
                case 'home':
                    redirectUrl = 'https://www.notion.so/Home-Program-2815af47120b808e93edeb82d5f0af0d?source=copy_link';
                    break;
                case 'gym':
                    redirectUrl = 'https://www.notion.so/My-week-program-25b5af47120b80e9911dd1613f63146e?source=copy_link';
                    break;
                case 'outdoor':
                    redirectUrl = 'https://www.notion.so/Calisthenics-Home-Program-Intermediate-oriented-2815af47120b8044baaafe99bb700757?source=copy_link';
                    break;
                default:
                    redirectUrl = 'https://www.notion.so/My-week-program-25b5af47120b80e9911dd1613f63146e?source=copy_link';
            }
            window.location.href = redirectUrl;
        }, 1000);
        
    } catch (error) {
        console.error('Error saving lead:', error);
        console.error('Error details:', error.message);
        showMessage('Something went wrong. Please try again.', 'error');
    } finally {
        setLoadingState(false);
    }
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show message
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.classList.add('show');
    
    // Hide message after 5 seconds
    setTimeout(() => {
        messageDiv.classList.remove('show');
    }, 5000);
}

// Loading state
function setLoadingState(loading) {
    if (loading) {
        signupForm.classList.add('loading');
        ctaButton.textContent = 'Getting Your Program...';
    } else {
        signupForm.classList.remove('loading');
        ctaButton.textContent = 'Get My FREE Program';
    }
}


// Smooth scroll for any anchor links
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

// Intersection Observer for animations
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

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.content-left, .content-right, .signup-section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add hover effects to app store buttons
document.querySelectorAll('.app-button').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0) scale(1)';
    });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        const form = e.target.closest('form');
        if (form) {
            form.dispatchEvent(new Event('submit'));
        }
    }
});

// Add focus styles for better accessibility
document.querySelectorAll('input, button').forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outline = '2px solid #00d4ff';
        element.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', () => {
        element.style.outline = 'none';
        element.style.outlineOffset = '0';
    });
});

// Error handling for Supabase connection
window.addEventListener('error', (e) => {
    if (e.message.includes('supabase')) {
        console.warn('Supabase connection issue. Please check your configuration.');
        showMessage('Service temporarily unavailable. Please try again later.', 'error');
    }
});

// Add some interactive background effects
function createFloatingElements() {
    const container = document.querySelector('.container');
    
    for (let i = 0; i < 5; i++) {
        const element = document.createElement('div');
        element.className = 'floating-element';
        element.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(0, 212, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
        `;
        
        document.body.appendChild(element);
    }
}

// Add floating animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
        50% { transform: translateY(-20px) rotate(180deg); opacity: 0.8; }
    }
`;
document.head.appendChild(style);

// Initialize floating elements
document.addEventListener('DOMContentLoaded', createFloatingElements);

// Console welcome message
console.log(`
🚀 Bogdan Pavluk Landing Page Loaded Successfully!

Features:
✅ Modern fitness/tech design
✅ Dark gradient background
✅ Neon blue accents
✅ Responsive layout
✅ Supabase integration
✅ Smooth animations
✅ Accessibility features
✅ Hero image display

Remember to update your Supabase credentials in script.js!
`);
