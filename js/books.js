// =========================================================
// books.js, used on the Books and Prices page
// Filters the book table while the user types in the search box
// =========================================================

const searchBox = document.getElementById("searchBox");
const rows = document.querySelectorAll("#bookTable tbody tr");
const resultCount = document.getElementById("resultCount");

// Shows how many books are visible
function updateCount(visible) {
  resultCount.textContent = "Showing " + visible + " of " + rows.length + " books";
}

// Runs every time the user types a letter
searchBox.addEventListener("input", function () {
  const searchText = searchBox.value.toLowerCase();
  let visible = 0;

  // Check every row of the table
  rows.forEach(function (row) {
    const rowText = row.textContent.toLowerCase();

    if (rowText.includes(searchText)) {
      row.style.display = "";      // show the row
      visible++;
    } else {
      row.style.display = "none";  // hide the row
    }
  });

  updateCount(visible);
});

// Show the count once when the page first loads
updateCount(rows.length);
