import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SchoolDashboard = () => {
    const [graphData, setGraphData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Replace with your local .NET API URL
        axios.get('https://localhost:7047/api/curriculum/visualize')
            .then(response => {
                setGraphData(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center mt-10">Loading School Data...</div>;

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <header className="mb-10 text-center">
                <h1 className="text-4xl font-bold text-indigo-700">School Technology Matrix</h1>
                <p className="text-gray-600 mt-2">Data sourced from Neo4j Graph Database</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {graphData.map((item, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <div className="p-6">
                            <h2 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">
                                {item.school}
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {item.techStack.map((tech, tIndex) => (
                                    <span 
                                        key={tIndex} 
                                        className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-medium"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SchoolDashboard;