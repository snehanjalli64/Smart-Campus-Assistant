
function showInfo(type) {

    let result = document.getElementById("result");

    let information = "";

    if (type === "library") {

        information = `
            <h2>Library Information 📚</h2>
            <p>Opening Time: 9:00 AM</p>
            <p>Closing Time: 5:00 PM</p>
            <p>Available: Books, Journals and Digital Resources</p>
        `;

    }

    else if (type === "timetable") {

        information = `
            <h2>Class Timetable 🕒</h2>
            <p>9:00 AM - Mathematics</p>
            <p>10:00 AM - DBMS</p>
            <p>11:00 AM - Java Programming</p>
            <p>1:00 PM - Machine Learning</p>
            <p>2:00 PM - Lab Session</p>
        `;

    }

    else if (type === "faculty") {

        information = `
            <h2>Faculty Information 👨‍🏫</h2>
            <p>CSE Department - Computer Science</p>
            <p>AI Department - Artificial Intelligence</p>
            <p>ECE Department - Electronics</p>
            <p>Contact your department office for faculty details.</p>
        `;

    }

    else if (type === "announcements") {

        information = `
            <h2>Campus Announcements 📢</h2>
            <p>New semester updates are available.</p>
            <p>Check your timetable regularly.</p>
            <p>Contact the college office for official notices.</p>
        `;

    }

    result.innerHTML = information;

    result.style.display = "block";

}
