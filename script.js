let chartInstance = null;
// Dummy recruiter data split by filters
const recruiterData = {
  1: {
    currentMonth: { total: 15, success: 5, rejected: 7, pipeline: 3 },
    lastMonth: { total: 60, success: 30, rejected: 20, pipeline: 10 },
    year: { total: 400, success: 200, rejected: 150, pipeline: 50 },
  },
  2: {
    currentMonth: { total: 20, success: 10, rejected: 7, pipeline: 3 },
    lastMonth: { total: 70, success: 35, rejected: 30, pipeline: 5 },
    year: { total: 450, success: 230, rejected: 160, pipeline: 60 },
  },
  3: {
    currentMonth: { total: 12, success: 4, rejected: 5, pipeline: 3 },
    lastMonth: { total: 55, success: 20, rejected: 20, pipeline: 15 },
    year: { total: 300, success: 120, rejected: 100, pipeline: 80 },
  },
  4: {
    currentMonth: { total: 14, success: 0, rejected: 8, pipeline: 6 },
    lastMonth: { total: 55, success: 20, rejected: 25, pipeline: 10 },
    year: { total: 320, success: 140, rejected: 120, pipeline: 60 },
  },
  5: {
    currentMonth: { total: 10, success: 3, rejected: 5, pipeline: 2 },
    lastMonth: { total: 50, success: 15, rejected: 20, pipeline: 15 },
    year: { total: 280, success: 100, rejected: 110, pipeline: 70 },
  },
};

// Selectors
const recruiterSelect = document.getElementById("recruiterSelect");
const filterSelect = document.getElementById("filterSelect");
const customRange = document.getElementById("customRange");
const startDateInput = document.getElementById("startDate");
const endDateInput = document.getElementById("endDate");

const totalStat = document.getElementById("totalStat");
const successStat = document.getElementById("successStat");
const rejectedStat = document.getElementById("rejectedStat");
const pipelineStat = document.getElementById("pipelineStat");

let profileChart;

// Function to render chart + cards
function renderData() {
  const recruiterId = recruiterSelect.value;
  const filter = filterSelect.value;
  let data;

  if (filter === "custom") {
    const start = startDateInput.value;
    const end = endDateInput.value;
    if (start && end) {
      const monthData = recruiterData[recruiterId]["month"];
      data = {
        total: Math.round(monthData.total * 0.5),
        success: Math.round(monthData.success * 0.5),
        rejected: Math.round(monthData.rejected * 0.5),
        pipeline: Math.round(monthData.pipeline * 0.5),
      };
    } else {
      // If no dates chosen yet, fallback to month
      data = recruiterData[recruiterId]["month"];
    }
  } else {
    data = recruiterData[recruiterId][filter];
  }

  // Update stat cards
  totalStat.textContent = data.total;
  successStat.textContent = data.success;
  rejectedStat.textContent = data.rejected;
  pipelineStat.textContent = data.pipeline;

  // Chart data
  const chartData = {
    labels: ["Total", "Success", "Rejected", "Pipeline"],
    datasets: [
      {
        label: "Profiles",
        data: [data.total, data.success, data.rejected, data.pipeline],
        backgroundColor: ["#0d6efd", "#198754", "#dc3545", "#ffc107"],
      },
    ],
  };

  const ctx = document.getElementById("profileChart").getContext("2d");
  if (profileChart) profileChart.destroy();
  profileChart = new Chart(ctx, {
    type: "bar",
    data: chartData,
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: `Recruiter ${recruiterId} Profile Summary ${filter.toUpperCase()}`,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: "Number of Profiles" },
        },
        x: {
          title: { display: true, text: "Profile Status" },
        },
      },
    },
  });
}

filterSelect.addEventListener("change", () => {
  if (filterSelect.value === "custom") {
    customRange.classList.remove("d-none");
  } else {
    customRange.classList.add("d-none");
  }
  renderData();
});
recruiterSelect.addEventListener("change", renderData);
[startDateInput, endDateInput].forEach((input) => {
  input.addEventListener("change", renderData);
});

renderData();
