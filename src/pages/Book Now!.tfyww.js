// Filename: public/pages/your-page-name.js (or .jsw for a public module)

import { fetch } from 'wix-fetch'; // Required for making HTTP requests

$w.onReady(function () {
    // Assuming your button has the ID 'myIncrementButton'
    const incrementButton = $w('#myIncrementButton');
    // Assuming a text element to display status, e.g., 'statusText'
    const statusText = $w('#statusText');

    if (incrementButton) {
        incrementButton.onClick(async () => {
            statusText.text = 'Incrementing cell...';
            statusText.show(); // Show status message

            try {
                // Call the backend HTTP function
                const response = await fetch('/_functions/incrementCell', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    // No body needed as all parameters are retrieved from Secrets Manager on the backend
                });

                const responseData = await response.json();

                if (response.ok) {
                    statusText.text = `Success! Cell incremented to: ${responseData.newValue}`;
                    // Optionally disable button briefly or give visual feedback
                } else {
                    statusText.text = `Error: ${responseData.error || 'Unknown error'}`;
                    console.error('Backend error response:', responseData);
                }
            } catch (error) {
                statusText.text = 'An unexpected error occurred.';
                console.error('Frontend fetch error:', error);
            } finally {
                // Hide status message after a short delay
                setTimeout(() => {
                    statusText.hide();
                    statusText.text = ''; // Clear text
                }, 3000); // Hide after 3 seconds
            }
        });
    } else {
        console.error("Button with ID 'myIncrementButton' not found on page.");
    }
});