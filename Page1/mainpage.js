// 1. Scroll Progress Bar & Scroll Reveal Animation
function handleScrollEffects() {
    // Update top progress bar
    var progressBar = document.getElementById("progressBar");
    if (progressBar) {
        var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        var scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollHeight > 0) {
            var scrolled = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = scrolled + "%";
        }
    }

    // Reveal content boxes as user scrolls down
    var reveals = document.getElementsByClassName("reveal");
    var windowHeight = window.innerHeight;

    for (var i = 0; i < reveals.length; i++) {
        var elementTop = reveals[i].getBoundingClientRect().top;
        if (elementTop < windowHeight - 60) {
            reveals[i].className = "content-box reveal visible";
        }
    }
}

window.onscroll = handleScrollEffects;
window.onload = function() {
    handleScrollEffects();
    loadSubmissionData();
};

// 2. Toggle Real-Life Example Boxes on Topic Pages
function toggleExample(boxId) {
    var box = document.getElementById(boxId);
    if (box.style.display === "block") {
        box.style.display = "none";
    } else {
        box.style.display = "block";
    }
}

// 3. Save Enquiry Form Choices and Redirect to Submission Success
function submitEnquiry() {
    var fullName = document.getElementById("fullName").value;
    var email = document.getElementById("email").value;
    var role = document.getElementById("userRole").value;
    var message = document.getElementById("message").value;

    // Collect checked checkboxes (Topics of Interest)
    var checkboxes = document.getElementsByName("topics");
    var selectedTopics = [];
    for (var i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            selectedTopics.push(checkboxes[i].value);
        }
    }

    var topicsText = "None selected";
    if (selectedTopics.length > 0) {
        topicsText = selectedTopics.join(", ");
    }

    // Collect selected radio button (Preferred Contact Method)
    var radios = document.getElementsByName("contactMethod");
    var chosenContact = "Not specified";
    for (var j = 0; j < radios.length; j++) {
        if (radios[j].checked) {
            chosenContact = radios[j].value;
        }
    }

    // Save all values into browser localStorage
    localStorage.setItem("ai_fullName", fullName);
    localStorage.setItem("ai_email", email);
    localStorage.setItem("ai_role", role);
    localStorage.setItem("ai_topics", topicsText);
    localStorage.setItem("ai_contact", chosenContact);
    localStorage.setItem("ai_message", message);

    // Go to Submission Success page
    window.location.href = "SubmissionSuccess.html";
    return false;
}

// 4. Display Saved Choices on SubmissionSuccess.html
function loadSubmissionData() {
    var nameCell = document.getElementById("showName");
    if (!nameCell) {
        return; // Not on the Submission Success page
    }

    var savedName = localStorage.getItem("ai_fullName");
    if (!savedName) {
        document.getElementById("noDataNotice").style.display = "block";
        document.getElementById("summaryTable").style.display = "none";
        return;
    }

    document.getElementById("showName").innerHTML = savedName;
    document.getElementById("showEmail").innerHTML = localStorage.getItem("ai_email");
    document.getElementById("showRole").innerHTML = localStorage.getItem("ai_role");
    document.getElementById("showTopics").innerHTML = localStorage.getItem("ai_topics");
    document.getElementById("showContact").innerHTML = localStorage.getItem("ai_contact");
    document.getElementById("showMessage").innerHTML = localStorage.getItem("ai_message");
}