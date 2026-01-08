// DOM Elements
const videoTopicInput = document.getElementById('videoTopic');
const platformButtons = document.querySelectorAll('.platform-btn');
const generateButton = document.getElementById('generateBtn');
const loadingIndicator = document.getElementById('loadingIndicator');
const resultsSection = document.getElementById('resultsSection');
const fireText = document.getElementById('fireText');
const mouseEffects = document.querySelector('.mouse-effects');
const waterDroplets = document.querySelector('.water-droplets');

// State Variables
let currentPlatform = 'youtube';
let isGenerating = false;

// Initialize Platform Selection
platformButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        platformButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Update current platform
        currentPlatform = button.getAttribute('data-platform');
        
        // Create water drop effect
        createWaterDrop(button);
    });
});

// Generate Button Click Handler
generateButton.addEventListener('click', async () => {
    if (isGenerating) return;
    
    const topic = videoTopicInput.value.trim();
    
    if (!topic) {
        showError('Please enter a video topic');
        return;
    }
    
    // Start generation process
    isGenerating = true;
    generateButton.disabled = true;
    
    // Show loading indicator
    loadingIndicator.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    
    // Create water drop effect on button
    createWaterDrop(generateButton);
    
    // Simulate API call with timeout
    try {
        // In a real app, you would make an API call here
        await simulateGeneration(topic, currentPlatform);
        
        // Show results
        loadingIndicator.classList.add('hidden');
        resultsSection.classList.remove('hidden');
        
        // Add animation effect
        resultsSection.style.animation = 'none';
        setTimeout(() => {
            resultsSection.style.animation = 'fadeIn 0.5s ease-out';
        }, 10);
        
        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
    } catch (error) {
        showError('Failed to generate content. Please try again.');
    } finally {
        isGenerating = false;
        generateButton.disabled = false;
    }
});

// Simulate AI Generation
async function simulateGeneration(topic, platform) {
    return new Promise(resolve => {
        setTimeout(() => {
            // Update the results with generated content
            updateResultsWithGeneratedContent(topic, platform);
            resolve();
        }, 2000); // 2 second delay to simulate AI processing
    });
}

// Update Results with Generated Content
function updateResultsWithGeneratedContent(topic, platform) {
    // Generate titles based on topic and platform
    const titles = [
        `${topic.toUpperCase()}: This Changes EVERYTHING in 2024!`,
        `The ${topic} SECRET Nobody Tells You About`,
        `How I Got 1M Views With ${topic} (Step-by-Step)`,
        `${platform === 'youtube' ? 'YouTube' : 'Facebook'} HATES This ${topic} Method`
    ];
    
    // Update titles in the UI
    const titleItems = document.querySelectorAll('.title-item');
    titleItems.forEach((item, index) => {
        if (titles[index]) {
            item.textContent = titles[index];
        }
    });
    
    // Update