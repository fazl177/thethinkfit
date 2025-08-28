// Testimonial Slider
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.testimonial-dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
}

dots.forEach(dot => {
    dot.addEventListener('click', function() {
        const slideIndex = parseInt(this.getAttribute('data-slide'));
        showTestimonial(slideIndex);
    });
});

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        const isOpen = answer.classList.contains('open');
        
        // Close all answers first
        document.querySelectorAll('.faq-answer').forEach(ans => {
            ans.classList.remove('open');
        });
        
        // Toggle the clicked one if it wasn't open
        if (!isOpen) {
            answer.classList.add('open');
            this.classList.add('active');
        } else {
            this.classList.remove('active');
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animation on scroll
function animateOnScroll() {
    animateElements('.feature-card', 'animated');
    animateElements('.benefit-item', 'animated');
    animateElements('.reward-card', 'animated');
    animateElements('.device-card', 'animated');
    animateElements('.pricing-card', 'animated');
    animateElements('.cta-section', 'animated');
    animateElements('.faq-item', 'animated', 100);
    animateElements('.footer-link', 'animated', 50, true);
}

function animateElements(selector, className, delay = 100, stagger = false) {
    const elements = document.querySelectorAll(selector);
    let delayCount = 0;
    
    elements.forEach((element, index) => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            if (stagger) {
                setTimeout(() => {
                    element.classList.add(className);
                }, delayCount);
                delayCount += delay;
            } else {
                setTimeout(() => {
                    element.classList.add(className);
                }, index * delay);
            }
        }
    });
}

// Initialize animations on load
window.addEventListener('load', () => {
    animateOnScroll();
    
    // Add typewriter effect
    const words = ["Real Rewards", "Healthy Habits", "Employee Engagement", "Wellness Goals"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.querySelector('.typewriter');
    
    function typeWriter() {
        const currentWord = words[wordIndex];
        const currentChar = currentWord.substring(0, charIndex);
        typewriterElement.textContent = currentChar;
        
        if (!isDeleting && charIndex < currentWord.length) {
            charIndex++;
            setTimeout(typeWriter, 100);
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(typeWriter, 50);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
            setTimeout(typeWriter, 1000);
        }
    }
    
    // Start typewriter effect after a delay
    setTimeout(typeWriter, 1500);
});

window.addEventListener('scroll', animateOnScroll);

// Chatbot functionality
const chatbotButton = document.querySelector('.chatbot-button');
const chatbotWindow = document.querySelector('.chatbot-window');
const chatbotClose = document.querySelector('.chatbot-close');
const chatInput = document.querySelector('.chatbot-input input');
const chatSendButton = document.querySelector('.chatbot-input button');
const chatMessages = document.querySelector('.chatbot-messages');
const quickReplies = document.querySelectorAll('.quick-reply');

// Toggle chatbot window
chatbotButton.addEventListener('click', () => {
    chatbotWindow.classList.toggle('open');
});

// Close chatbot window
chatbotClose.addEventListener('click', () => {
    chatbotWindow.classList.remove('open');
});

// Send message function
function sendMessage() {
    const messageText = chatInput.value.trim();
    if (messageText) {
        // Add user message
        addMessage(messageText, 'user');
        chatInput.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Bot response after a delay
        setTimeout(() => {
            removeTypingIndicator();
            const botResponse = getBotResponse(messageText);
            addMessage(botResponse, 'bot');
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    }
}

// Send message on button click
chatSendButton.addEventListener('click', sendMessage);

// Send message on Enter key
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Quick reply functionality
quickReplies.forEach(reply => {
    reply.addEventListener('click', () => {
        const replyText = reply.textContent;
        addMessage(replyText, 'user');
        
        // Show typing indicator
        showTypingIndicator();
        
        // Bot response after a delay
        setTimeout(() => {
            removeTypingIndicator();
            const botResponse = getBotResponse(replyText);
            addMessage(botResponse, 'bot');
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1000);
    });
});

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'bot' ? 'bot-message' : 'user-message');
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('typing-indicator');
    typingDiv.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    typingDiv.id = 'typing-indicator';
    chatMessages.appendChild(typingDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Remove typing indicator
function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Simple bot response logic
function getBotResponse(userMessage) {
    userMessage = userMessage.toLowerCase();
    
    if (userMessage.includes('how does it work') || userMessage.includes('how it works')) {
        return "Think Fit works in 3 simple steps: 1) Your company funds a rewards wallet, 2) Employees sync their fitness devices and earn points for activity, 3) Employees redeem points for rewards. We handle all the fulfillment!";
    } else if (userMessage.includes('pricing') || userMessage.includes('cost')) {
        return "Think Fit charges a small platform fee of 5-10% included in the reward costs. There are no setup fees or ongoing licensing costs. You only pay for rewards that employees actually redeem.";
    } else if (userMessage.includes('device') || userMessage.includes('fitbit') || userMessage.includes('apple') || userMessage.includes('google')) {
        return "Think Fit works with most popular fitness devices and apps including Apple Health, Google Fit, Fitbit, Samsung Health, Wear OS, and Huawei Health. Employees can sync their existing devices - no need for special wearables.";
    } else if (userMessage.includes('hi') || userMessage.includes('hello') || userMessage.includes('hey')) {
        return "Hello! 😊 I'm here to help you learn more about Think Fit. What would you like to know?";
    } else {
        return "I'm still learning! For more detailed information, you might want to check our FAQ section or contact our support team. Is there anything else I can help with?";
    }
}