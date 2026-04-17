/**
 * NSUK Chatbot Knowledge Base & Logic
 * Handles basic student inquiries about Nasarawa State University.
 */

const KNOWLEDGE_BASE = {
    "admission": `
        <strong>Admission Guide 🎓</strong><br><br>
        Admission to <strong>NSUK</strong> involves three main phases:<br>
        • <strong>Prep:</strong> 5 O'Level credits (incl. Maths/English).<br>
        • <strong>Apply:</strong> Create a profile on <a href="https://nsuk.edu.ng" class="underline text-primary">nsuk.edu.ng</a>.<br>
        • <strong>Verify:</strong> Upload results & generate your RRR.<br><br>
        Would you like to know about current cut-off marks?`,

    "faculty": `
        <strong>Our Faculties 🏛️</strong><br><br>
        NSUK is home to diverse academic excellence:<br>
        • Natural & Applied Sciences<br>
        • Social Sciences & Arts<br>
        • Law & Education<br>
        • Agriculture (Pyanku Campus)<br><br>
        Which faculty are you interested in?`,

    "location": `
        <strong>Campus Locations 📍</strong><br><br>
        The <strong>Main Campus</strong> is located along the Keffi-Akwanga Road in Keffi.<br>
        Our <strong>Pyanku Campus</strong> houses the Faculty of Agriculture.<br><br>
        Do you need directions to a specific office?`,

    "default": "I'm sorry, I couldn't find specific information on that. Please visit the <strong>Student Affairs office</strong> or check the <a href='https://nsuk.edu.ng' class='underline'>Official Portal</a>."
};

export function processInput(input) {
    const text = input.toLowerCase();
    
    if (text.includes('admission') || text.includes('apply')) return KNOWLEDGE_BASE.admission;
    if (text.includes('faculty') || text.includes('course')) return KNOWLEDGE_BASE.faculty;
    if (text.includes('where') || text.includes('location')) return KNOWLEDGE_BASE.location;
    
    return KNOWLEDGE_BASE.default;
}