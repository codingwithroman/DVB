import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const MovesByMonthChart = ({ moves }) => {
    // Prepare the data
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June', 
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Group moves by month
    const moveCountsByMonth = new Array(12).fill(0); // Initialize with zeros
    moves.forEach((move) => {
        const moveDate = move.planningDetails.moveDate;
        if (moveDate) {
            const monthIndex = new Date(moveDate).getMonth(); // Get month as 0-11
            moveCountsByMonth[monthIndex]++;
        }
    });

    // Chart.js data configuration
    const data = {
        labels: months,
        datasets: [
            {
                label: 'Total Moves',
                data: moveCountsByMonth,
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    // Chart.js options
    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: 'top',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1,
                },
            },
        },
    };

    return (
        <div style={{ width: '80%', margin: '0 auto' }}>
            <h3>Total Moves by Month</h3>
            <Bar data={data} options={options} />
        </div>
    );
};

const TestChart = () => {
    const data = {
        labels: ['January', 'February', 'March'],
        datasets: [
            {
                label: 'Moves',
                data: [5, 10, 15],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    return <Bar data={data} />;
};

export default TestChart;