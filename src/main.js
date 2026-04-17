import { processInput } from './utils/chat-logic.js';

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const messagesContainer = document.getElementById('messages');
    const chatWindow = document.getElementById('chat-window');

    if (!input || !sendBtn || !messagesContainer) return;

    const createMessageElement = (text, sender) => {
        const wrapper = document.createElement('div');
        wrapper.className = `flex gap-4 max-w-[80%] ${sender === 'user' ? 'self-end flex-row-reverse' : ''}`;

        const iconDiv = document.createElement('div');
        iconDiv.className = `w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-1 ${
            sender === 'user' ? 'bg-secondary-container text-on-secondary-container' : 'bg-primary/10 text-primary'
        }`;
        
        const icon = document.createElement('span');
        icon.className = 'material-symbols-outlined text-sm';
        icon.textContent = sender === 'user' ? 'person' : 'smart_toy';
        iconDiv.appendChild(icon);

        const contentDiv = document.createElement('div');
        contentDiv.className = `${
            sender === 'user' 
                ? 'bg-primary text-on-primary rounded-2xl rounded-tr-none shadow-md' 
                : 'bg-surface-container-highest text-on-surface rounded-2xl rounded-tl-none shadow-sm'
        } p-4`;

        const p = document.createElement('p');
        p.className = 'leading-relaxed text-sm md:text-base';
        p.innerHTML = text;
        contentDiv.appendChild(p);

        wrapper.appendChild(iconDiv);
        wrapper.appendChild(contentDiv);
        return wrapper;
    };

    const formatResponse = (text) => {
        if (!text) return '';
        
        // Handle bold: **text**
        let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
        // Handle bullet points
        // 1. At start of line or string
        formatted = formatted.replace(/^[\s]*[\*\-][\s]+/gm, '• ');
        
        // 2. In the middle of text (lazy lists) - replace with break and bullet
        formatted = formatted.replace(/\s+[\*\-][\s]+/g, '<br>• ');
        
        // Handle links: [text](url)
        formatted = formatted.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary underline font-bold" target="_blank">$1</a>');
        
        // Handle newlines
        formatted = formatted.replace(/\n/g, '<br>');
        
        return formatted;
    };

    const addMessage = (text, sender) => {
        const content = sender === 'bot' ? formatResponse(text) : text;
        const msgElement = createMessageElement(content, sender);
        messagesContainer.appendChild(msgElement);
        
        // Auto-scroll to bottom
        chatWindow.scrollTop = chatWindow.scrollHeight;
    };

    const handleSend = async () => {
        const text = input.value.trim();
        if (text) {
            addMessage(text, 'user');
            input.value = '';
            
            // Add a temporary "Thinking..." message
            // Inside handleSend...
    const thinkingMsg = createMessageElement('<span class="italic animate-pulse">Keffi Scholar is typing...</span>', 'bot');
            messagesContainer.appendChild(thinkingMsg);
            chatWindow.scrollTop = chatWindow.scrollHeight;

            try {
                const response = await fetch('http://localhost:3000/api/chat', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ message: text }),
                });

                if (!response.ok) throw new Error('Network response was not ok');

                const data = await response.json();
                
                // Remove the thinking message and add the real response
                messagesContainer.removeChild(thinkingMsg);
                addMessage(data.reply, 'bot');
            } catch (error) {
                console.error('Error:', error);
                messagesContainer.removeChild(thinkingMsg);
                addMessage("I'm sorry, I'm having trouble connecting to my brain right now. Please ensure the backend server is running.", 'bot');
            }
        }
    };

    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
});