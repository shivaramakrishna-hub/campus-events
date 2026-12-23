
/* Default Events */

const defaultEvents = [
    {
        id: 1,
        name: "Coding Competition",
        date: "2027-01-15",
        time: "10:00",
        venue: "Computer Lab",
        category: "Technical"
    },
    {
        id: 2,
        name: "Cultural Fest",
        date: "2027-01-20",
        time: "11:00",
        venue: "Auditorium",
        category: "Cultural"
    },
    {
        id: 3,
        name: "Sports Meet",
        date: "2027-01-25",
        time: "09:00",
        venue: "College Ground",
        category: "Sports"
    }
];

/* Get Data from LocalStorage */

let events = JSON.parse(
    localStorage.getItem("events")
) || defaultEvents;

let registrations = JSON.parse(
    localStorage.getItem("registrations")
) || [];

let announcements = JSON.parse(
    localStorage.getItem("announcements")
) || [];

/* Save Data */

function saveData() {
    localStorage.setItem("events", JSON.stringify(events));

    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );

    localStorage.setItem(
        "announcements",
        JSON.stringify(announcements)
    );
}

/* Prevent HTML in user-entered text */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(c) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c];
    });
}

/* Display Events */

const eventList = document.getElementById("eventList");

if (eventList) {
    eventList.innerHTML = "";

    events.forEach(function(event) {
        eventList.innerHTML += `
            <div class="card">
                <h3>${escapeHTML(event.name)}</h3>

                <p><b>Date:</b> ${event.date}</p>

                <p><b>Time:</b> ${event.time}</p>

                <p><b>Venue:</b> ${escapeHTML(event.venue)}</p>

                <p><b>Category:</b>
                    ${escapeHTML(event.category)}
                </p>

                <a href="register.html?id=${event.id}"
                   class="btn">
                    Register
                </a>
            </div>
        `;
    });

    if (events.length === 0) {
        eventList.innerHTML = "<p>No events available.</p>";
    }
}

/* Select Event for Registration */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    const params = new URLSearchParams(window.location.search);
    const eventId = Number(params.get("id"));

    const selected = events.find(function(event) {
        return event.id === eventId;
    });

    if (!selected) {
        alert("Please select an event first.");
        window.location.href = "events.html";
    } else {
        document.getElementById("selectedEvent").value =
            selected.name;
    }

    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        if (!selected) return;

        const name =
            document.getElementById("studentName").value.trim();

        const roll =
            document.getElementById("rollNumber").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const department =
            document.getElementById("department").value.trim();

        const duplicate = registrations.some(function(r) {
            return r.eventId === eventId &&
                r.roll.toLowerCase() === roll.toLowerCase();
        });

        if (duplicate) {
            alert("Already registered for this event!");
            return;
        }

        registrations.push({
            name: name,
            roll: roll,
            email: email,
            department: department,
            eventId: eventId,
            eventName: selected.name
        });

        saveData();

        alert("Registration Successful!");

        window.location.href = "myevents.html";
    });
}

/* Display Registered Events */

const registeredEvents =
    document.getElementById("registeredEvents");

if (registeredEvents) {
    registeredEvents.innerHTML = "";

    registrations.forEach(function(r) {
        registeredEvents.innerHTML += `
            <div class="message">
                <h3>${escapeHTML(r.eventName)}</h3>
                <p>Student: ${escapeHTML(r.name)}</p>
                <p>Roll Number: ${escapeHTML(r.roll)}</p>
                <p>Department: ${escapeHTML(r.department)}</p>
            </div>
        `;
    });

    if (registrations.length === 0) {
        registeredEvents.innerHTML =
            "<p>No registrations yet.</p>";
    }
}

/* Admin - Add Event */

const addEventForm =
    document.getElementById("addEventForm");

if (addEventForm) {
    addEventForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const newEvent = {
            id: Date.now(),
            name: document.getElementById("eventName").value.trim(),
            date: document.getElementById("eventDate").value,
            time: document.getElementById("eventTime").value,
            venue: document.getElementById("venue").value.trim(),
            category: document.getElementById("category").value
        };

        events.push(newEvent);

        saveData();

        alert("Event Added Successfully!");

        window.location.reload();
    });
}

/* Admin - Manage Events */

const manageEvents =
    document.getElementById("manageEvents");

if (manageEvents) {
    manageEvents.innerHTML = "";

    events.forEach(function(event) {
        manageEvents.innerHTML += `
            <div class="message">
                <h3>${escapeHTML(event.name)}</h3>
                <p>Date: ${event.date}</p>
                <p>Venue: ${escapeHTML(event.venue)}</p>

                <button class="btn delete"
                    onclick="deleteEvent(${event.id})">
                    Delete
                </button>
            </div>
        `;
    });
}

/* Delete Event */

function deleteEvent(id) {
    if (confirm("Delete this event and its registrations?")) {
        events = events.filter(function(event) {
            return event.id !== id;
        });

        registrations = registrations.filter(function(r) {
            return r.eventId !== id;
        });

        saveData();

        window.location.reload();
    }
}

/* Admin - Post Announcement */

const announcementForm =
    document.getElementById("announcementForm");

if (announcementForm) {
    announcementForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const text = document.getElementById(
            "announcementText"
        ).value.trim();

        if (!text) return;

        announcements.unshift(text);

        saveData();

        alert("Announcement Posted!");

        announcementForm.reset();
    });
}

/* Display Announcements on Home Page */

const announcementList =
    document.getElementById("announcements");

if (announcementList) {
    announcementList.innerHTML = "";

    announcements.forEach(function(text) {
        announcementList.innerHTML += `
            <div class="message">
                ${escapeHTML(text)}
            </div>
        `;
    });

    if (announcements.length === 0) {
        announcementList.innerHTML =
            "<p>No announcements available.</p>";
    }
}

/* Admin - View Registrations */

const allRegistrations =
    document.getElementById("allRegistrations");

if (allRegistrations) {
    allRegistrations.innerHTML = "";

    registrations.forEach(function(r) {
        allRegistrations.innerHTML += `
            <div class="message">
                <p>Name: ${escapeHTML(r.name)}</p>
                <p>Roll: ${escapeHTML(r.roll)}</p>
                <p>Email: ${escapeHTML(r.email)}</p>
                <p>Department: ${escapeHTML(r.department)}</p>
                <p>Event: ${escapeHTML(r.eventName)}</p>
            </div>
        `;
    });

    if (registrations.length === 0) {
        allRegistrations.innerHTML =
            "<p>No student registrations.</p>";
    }
}
