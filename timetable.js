        document.addEventListener('DOMContentLoaded', () => {
            // Find and highlight today's row
            const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            const today = days[new Date().getDay()];
            document.querySelectorAll("#timetable tbody tr").forEach(row => {
                if (row.cells[0].textContent === today) {
                    row.classList.add("today");
                }
            });

            // Filter by day
            document.getElementById("dayFilter").addEventListener("change", function () {
                const selected = this.value;
                document.querySelectorAll("#timetable tbody tr").forEach(row => {
                    const day = row.cells[0].textContent;
                    row.style.display = (selected === "All" || day === selected) ? "" : "none";
                });
            });

            // Search course/instructor
            document.getElementById("searchBox").addEventListener("input", function () {
                const keyword = this.value.toLowerCase();
                document.querySelectorAll("#timetable tbody tr").forEach(row => {
                    const course = row.cells[1].textContent.toLowerCase();
                    const instructor = row.cells[4].textContent.toLowerCase();
                    row.style.display = (course.includes(keyword) || instructor.includes(keyword)) ? "" : "none";
                });
            });

            // Dark mode toggle with icon swap
            const toggleButton = document.getElementById("darkToggle");
            toggleButton.addEventListener("click", () => {
                document.body.classList.toggle("dark-mode");
                toggleButton.textContent = document.body.classList.contains("dark-mode") ? "💡" : "💡"; // Using same emoji for consistency
            });
        });
