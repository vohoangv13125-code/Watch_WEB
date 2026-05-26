document.addEventListener("DOMContentLoaded", function () {
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidPhone(phone) {
        return /^(0|\+84)[0-9]{9,10}$/.test(phone);
    }

    function findGroup(input) {
        return input.closest(".contact-group") || input.closest(".form-group");
    }

    function getErrorElement(input, customId) {
        if (customId) {
            return document.getElementById(customId);
        }

        const group = findGroup(input);
        if (!group) return null;

        let errorElement = group.querySelector(".error-message");

        if (!errorElement) {
            errorElement = document.createElement("span");
            errorElement.className = "error-message";
            group.appendChild(errorElement);
        }

        return errorElement;
    }

    function showError(input, message, customId) {
        const group = findGroup(input);
        const errorElement = getErrorElement(input, customId);

        input.classList.add("input-error");
        if (group) group.classList.add("error");
        if (errorElement) errorElement.textContent = message;
    }

    function clearError(input, customId) {
        const group = findGroup(input);
        const errorElement = getErrorElement(input, customId);

        input.classList.remove("input-error");
        if (group) group.classList.remove("error");
        if (errorElement) errorElement.textContent = "";
    }

    function showServiceError(message) {
        const checkboxList = document.querySelector(".checkbox-list");
        if (!checkboxList) return;

        let errorElement = checkboxList.parentElement.querySelector(".error-message");

        if (!errorElement) {
            errorElement = document.createElement("span");
            errorElement.className = "error-message";
            checkboxList.parentElement.appendChild(errorElement);
        }

        errorElement.textContent = message;
    }

    function clearServiceError() {
        const checkboxList = document.querySelector(".checkbox-list");
        if (!checkboxList) return;

        const errorElement = checkboxList.parentElement.querySelector(".error-message");
        if (errorElement) errorElement.textContent = "";
    }

    /* Kiểm tra form liên hệ */
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            const nameInput = document.getElementById("contactName");
            const emailInput = document.getElementById("contactEmail");
            const messageInput = document.getElementById("contactMessage");

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();
            let isValid = true;

            clearError(nameInput, "contactNameError");
            clearError(emailInput, "contactEmailError");
            clearError(messageInput, "contactMessageError");

            if (name === "") {
                showError(nameInput, "Vui lòng nhập tên khách hàng.", "contactNameError");
                isValid = false;
            } else if (/\d/.test(name)) {
                showError(nameInput, "Tên không được chứa ký tự số.", "contactNameError");
                isValid = false;
            }

            if (email === "") {
                showError(emailInput, "Vui lòng nhập email.", "contactEmailError");
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError(emailInput, "Email không đúng định dạng.", "contactEmailError");
                isValid = false;
            }

            if (message.length < 20) {
                showError(messageInput, "Nội dung phải có ít nhất 20 ký tự.", "contactMessageError");
                isValid = false;
            }

            if (!isValid) {
                event.preventDefault();
                return;
            }

            event.preventDefault();
            alert("Thông tin liên hệ đã được ghi nhận.");
            contactForm.reset();
        });
    }

    /* Kiểm tra form modal đặt dịch vụ */
    const pricingForm = document.getElementById("pricingForm");

    if (pricingForm) {
        pricingForm.addEventListener("submit", function (event) {
            const nameInput = document.getElementById("pricingName");
            const phoneInput = document.getElementById("pricingPhone");
            const emailInput = document.getElementById("pricingEmail");
            const requestInput = document.getElementById("pricingRequest");
            const serviceCheckboxes = document.querySelectorAll(".checkbox-list input[type='checkbox']");

            const name = nameInput.value.trim();
            const phone = phoneInput.value.trim();
            const email = emailInput.value.trim();
            const request = requestInput.value.trim();
            const hasService = Array.from(serviceCheckboxes).some(function (checkbox) {
                return checkbox.checked;
            });

            let isValid = true;

            clearError(nameInput);
            clearError(phoneInput);
            clearError(emailInput);
            clearError(requestInput);
            clearServiceError();

            if (name === "") {
                showError(nameInput, "Vui lòng nhập họ tên.");
                isValid = false;
            } else if (/\d/.test(name)) {
                showError(nameInput, "Họ tên không được chứa số.");
                isValid = false;
            }

            if (phone === "") {
                showError(phoneInput, "Vui lòng nhập số điện thoại.");
                isValid = false;
            } else if (!isValidPhone(phone)) {
                showError(phoneInput, "Số điện thoại không đúng định dạng.");
                isValid = false;
            }

            if (email === "") {
                showError(emailInput, "Vui lòng nhập email.");
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError(emailInput, "Email không đúng định dạng.");
                isValid = false;
            }

            if (!hasService) {
                showServiceError("Vui lòng chọn ít nhất một dịch vụ.");
                isValid = false;
            }

            if (request === "") {
                showError(requestInput, "Vui lòng nhập yêu cầu khác hoặc ghi không có.");
                isValid = false;
            }

            if (!isValid) {
                event.preventDefault();
                return;
            }

            event.preventDefault();
            alert("Yêu cầu đặt dịch vụ đã được ghi nhận.");
            pricingForm.reset();

            const pricingModal = document.getElementById("pricingModal");
            const modalOverlay = document.getElementById("modalOverlay");

            if (pricingModal && modalOverlay) {
                pricingModal.classList.remove("show");
                modalOverlay.classList.remove("show");
                document.body.classList.remove("modal-open");
            }
        });
    }
});
