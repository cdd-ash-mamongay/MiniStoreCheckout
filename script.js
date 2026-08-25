document.addEventListener("DOMContentLoaded", function () {

    const productCountInput = document.getElementById("productCount");
    const productsContainer = document.getElementById("productsContainer");
    const calculateBtn = document.getElementById("calculateBtn");
    const validationMessage = document.getElementById("validationMessage");
    const orderSummary = document.getElementById("orderSummary");


    // REQUIRED FUNCTION
    function calculateItemAmount(price, quantity) {
        return price * quantity;
    }


    // REQUIRED FUNCTION
    // if...else if...else
    function calculateDiscount(subtotal) {

        let discount = 0;

        if (subtotal >= 5000) {
            discount = subtotal * 0.10;
        }
        else if (subtotal >= 3000) {
            discount = subtotal * 0.07;
        }
        else if (subtotal >= 1000) {
            discount = subtotal * 0.05;
        }
        else {
            discount = 0;
        }

        return discount;
    }


    // REQUIRED FUNCTION
    // switch statement
    function getDeliveryFee(option) {

        switch (Number(option)) {

            case 1:
                return 0;

            case 2:
                return 80;

            case 3:
                return 150;

            default:
                return 0;
        }
    }


    // Generate products
    productCountInput.addEventListener("input", function () {

        const count = Number(productCountInput.value);

        productsContainer.innerHTML = "";

        if (!Number.isInteger(count) || count < 1) {
            return;
        }


        // REQUIRED FOR LOOP
        for (let i = 0; i < count; i++) {

            productsContainer.innerHTML +=
                "<h3>Product " + (i + 1) + "</h3>" +

                "<label for='productName-" + i + "'>" +
                "Product Name" +
                "</label>" +

                "<input type='text' id='productName-" + i + "'>" +

                "<br><br>" +

                "<label for='productPrice-" + i + "'>" +
                "Price" +
                "</label>" +

                "<input type='number' id='productPrice-" + i +
                "' min='0' step='0.01'>" +

                "<br><br>" +

                "<label for='productQuantity-" + i + "'>" +
                "Quantity" +
                "</label>" +

                "<input type='number' id='productQuantity-" + i +
                "' min='1' step='1'>" +

                "<br><br>";
        }

    });


    // Calculate Order
    calculateBtn.addEventListener("click", function () {

        const customerName =
            document.getElementById("customerName").value.trim();

        const productCount =
            Number(productCountInput.value);

        const deliveryOption =
            document.getElementById("deliveryOption").value;


        validationMessage.textContent = "";
        orderSummary.textContent = "";


        // Validate customer name
        if (customerName === "") {

            validationMessage.textContent =
                "Please enter Customer Name.";

            return;
        }


        // Validate number of products
        if (!Number.isInteger(productCount) || productCount < 1) {

            validationMessage.textContent =
                "Please enter a valid Number of Products.";

            return;
        }


        // Validate delivery
        if (deliveryOption === "") {

            validationMessage.textContent =
                "Please select a Delivery Option.";

            return;
        }


        let subtotal = 0;
        let productDetails = "";
        let valid = true;


        // REQUIRED FOR LOOP
        for (let i = 0; i < productCount; i++) {

            const productName =
                document.getElementById(
                    "productName-" + i
                ).value.trim();

            const price =
                parseFloat(
                    document.getElementById(
                        "productPrice-" + i
                    ).value
                );

            const quantity =
                Number(
                    document.getElementById(
                        "productQuantity-" + i
                    ).value
                );


            // Validation
            if (
                productName === "" ||
                !Number.isFinite(price) ||
                price <= 0 ||
                !Number.isInteger(quantity) ||
                quantity <= 0
            ) {

                valid = false;
                break;
            }


            // Calculate item amount
            const amount =
                calculateItemAmount(price, quantity);


            // Accumulator
            subtotal += amount;


            productDetails +=
                "\n" +
                (i + 1) + ". " + productName +
                "\n   Price: ₱" + price.toFixed(2) +
                "\n   Quantity: " + quantity +
                "\n   Amount: ₱" + amount.toFixed(2) +
                "\n";
        }


        if (!valid) {

            validationMessage.textContent =
                "Please complete all product information correctly.";

            return;
        }


        // Calculate discount
        const discount =
            calculateDiscount(subtotal);


        // Calculate delivery
        const deliveryFee =
            getDeliveryFee(deliveryOption);


        // Discount rate
        let discountRate = 0;

        if (subtotal >= 5000) {
            discountRate = 10;
        }
        else if (subtotal >= 3000) {
            discountRate = 7;
        }
        else if (subtotal >= 1000) {
            discountRate = 5;
        }


        // Delivery type
        let deliveryType = "";

        switch (Number(deliveryOption)) {

            case 1:
                deliveryType = "Store Pickup";
                break;

            case 2:
                deliveryType = "Standard Delivery";
                break;

            case 3:
                deliveryType = "Express Delivery";
                break;
        }


        // Final Amount
        const finalAmount =
            subtotal - discount + deliveryFee;


        // Display result
        orderSummary.textContent =
            "MINI STORE CHECKOUT SYSTEM\n\n" +

            "Customer: " + customerName + "\n" +

            productDetails +

            "\nORDER SUMMARY\n" +

            "Subtotal: ₱" +
            subtotal.toFixed(2) + "\n" +

            "Discount Rate: " +
            discountRate + "%\n" +

            "Discount Amount: ₱" +
            discount.toFixed(2) + "\n" +

            "Delivery Type: " +
            deliveryType + "\n" +

            "Delivery Fee: ₱" +
            deliveryFee.toFixed(2) + "\n" +

            "Final Amount: ₱" +
            finalAmount.toFixed(2);


        validationMessage.textContent =
            "Order calculated successfully.";

    });

});