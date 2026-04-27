const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter period of wave 1 (T1): ", (T1) => {
    rl.question("Enter height of wave 1 (H1): ", (H1) => {
        rl.question("Enter period of wave 2 (T2): ", (T2) => {
            rl.question("Enter height of wave 2 (H2): ", (H2) => {

                // Convert to numbers
                T1 = parseFloat(T1);
                H1 = parseFloat(H1);
                T2 = parseFloat(T2);
                H2 = parseFloat(H2);

                // Calculate wavelengths
                const lambda1 = 5.13 * T1 * T1;
                const lambda2 = 5.13 * T2 * T2;

                // Maximum wave height (constructive interference)
                const maxHeight = H1 + H2;

                // Output
                console.log("\n--- Results ---");
                console.log("Wavelength of Wave 1:", lambda1.toFixed(2));
                console.log("Wavelength of Wave 2:", lambda2.toFixed(2));
                console.log("Maximum Possible Wave Height:", maxHeight.toFixed(2));

                rl.close();
            });
        });
    });
});
