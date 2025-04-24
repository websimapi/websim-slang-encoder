import { chat } from "@neutralinojs/lib"; // Assuming websim is aliased or globally available

const messageInput = document.getElementById('message-input');
const slangButton = document.getElementById('slang-button');
const slangOutput = document.getElementById('slang-output');
const outputContainer = document.getElementById('output-container');

slangButton.addEventListener('click', async () => {
    const originalMessage = messageInput.value.trim();
    if (!originalMessage) {
        slangOutput.textContent = 'Please enter a message first.';
        return;
    }

    slangOutput.textContent = 'Slangifying...'; // Loading indicator
    outputContainer.style.borderColor = '#ccc'; // Reset border

    try {
        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are a slang translator. Your task is to convert the user's message into modern slang, specifically using terms and styles popular between 2022 and 2025. Maintain the original meaning but make it sound like someone deeply immersed in recent internet/youth culture would say it. Be creative and use relevant slang appropriately (e.g., "rizz", "bet", "no cap", "vibe check", "mid", "bussin'", "slay", "era", "delulu", "it's giving...", "ate", "periodt", "iykyk", "main character energy", "touch grass"). Do NOT add any extra explanation, commentary, or quotation marks around your response. Just output the translated slang message directly.`,
                },
                {
                    role: "user",
                    content: originalMessage,
                }
            ],
        });

        const slangMessage = completion.content.trim();
        slangOutput.textContent = slangMessage;
        outputContainer.style.borderColor = '#007bff'; // Indicate success

    } catch (error) {
        console.error("Error calling LLM:", error);
        slangOutput.textContent = 'Sorry, couldn\'t slangify that right now. Maybe the vibes are off?';
        outputContainer.style.borderColor = '#dc3545'; // Indicate error
    }
});

