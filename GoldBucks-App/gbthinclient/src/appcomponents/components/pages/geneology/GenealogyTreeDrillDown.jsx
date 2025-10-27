import React, { useState } from 'react';
import Tree from 'react-d3-tree';

// Dummy data for the 2-matrix MLM tree with 5 levels
const treeData = {
  name: "My GB ID",
  children: [
    {
      name: "Level 1 - Node 1",
      children: [
        {
          name: "Level 2 - Node 1.1",
          children: [
            {
              name: "Level 3 - Node 1.1.1",
              children: [
                {
                  name: "Level 4 - Node 1.1.1.1",
                  children: [
                    { name: "Level 5 - Node 1.1.1.1.1" },
                    { name: "Level 5 - Node 1.1.1.1.2" }
                  ]
                },
                {
                  name: "Level 4 - Node 1.1.1.2",
                  children: [
                    { name: "Level 5 - Node 1.1.1.2.1" },
                    { name: "Level 5 - Node 1.1.1.2.2" }
                  ]
                }
              ]
            },
            {
              name: "Level 3 - Node 1.1.2",
              children: [
                {
                  name: "Level 4 - Node 1.1.2.1",
                  children: [
                    { name: "Level 5 - Node 1.1.2.1.1" },
                    { name: "Level 5 - Node 1.1.2.1.2" }
                  ]
                },
                {
                  name: "Level 4 - Node 1.1.2.2",
                  children: [
                    { name: "Level 5 - Node 1.1.2.2.1" },
                    { name: "Level 5 - Node 1.1.2.2.2" }
                  ]
                }
              ]
            }
          ]
        },
        {
          name: "Level 2 - Node 1.2",
          children: [
            {
              name: "Level 3 - Node 1.2.1",
              children: [
                {
                  name: "Level 4 - Node 1.2.1.1",
                  children: [
                    { name: "Level 5 - Node 1.2.1.1.1" },
                    { name: "Level 5 - Node 1.2.1.1.2" }
                  ]
                },
                {
                  name: "Level 4 - Node 1.2.1.2",
                  children: [
                    { name: "Level 5 - Node 1.2.1.2.1" },
                    { name: "Level 5 - Node 1.2.1.2.2" }
                  ]
                }
              ]
            },
            {
              name: "Level 3 - Node 1.2.2",
              children: [
                {
                  name: "Level 4 - Node 1.2.2.1",
                  children: [
                    { name: "Level 5 - Node 1.2.2.1.1" },
                    { name: "Level 5 - Node 1.2.2.1.2" }
                  ]
                },
                {
                  name: "Level 4 - Node 1.2.2.2",
                  children: [
                    { name: "Level 5 - Node 1.2.2.2.1" },
                    { name: "Level 5 - Node 1.2.2.2.2" }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Level 1 - Node 2",
      children: [
        {
          name: "Level 2 - Node 2.1",
          children: [
            {
              name: "Level 3 - Node 2.1.1",
              children: [
                {
                  name: "Level 4 - Node 2.1.1.1",
                  children: [
                    { name: "Level 5 - Node 2.1.1.1.1" },
                    { name: "Level 5 - Node 2.1.1.1.2" }
                  ]
                },
                {
                  name: "Level 4 - Node 2.1.1.2",
                  children: [
                    { name: "Level 5 - Node 2.1.1.2.1" },
                    { name: "Level 5 - Node 2.1.1.2.2" }
                  ]
                }
              ]
            },
            {
              name: "Level 3 - Node 2.1.2",
              children: [
                {
                  name: "Level 4 - Node 2.1.2.1",
                  children: [
                    { name: "Level 5 - Node 2.1.2.1.1" },
                    { name: "Level 5 - Node 2.1.2.1.2" }
                  ]
                },
                {
                  name: "Level 4 - Node 2.1.2.2",
                  children: [
                    { name: "Level 5 - Node 2.1.2.2.1" },
                    { name: "Level 5 - Node 2.1.2.2.2" }
                  ]
                }
              ]
            }
          ]
        },
        {
          name: "Level 2 - Node 2.2",
          children: [
            {
              name: "Level 3 - Node 2.2.1",
              children: [
                {
                  name: "Level 4 - Node 2.2.1.1",
                  children: [
                    { name: "Level 5 - Node 2.2.1.1.1" },
                    { name: "Level 5 - Node 2.2.1.1.2" }
                  ]
                },
                {
                  name: "Level 4 - Node 2.2.1.2",
                  children: [
                    { name: "Level 5 - Node 2.2.1.2.1" },
                    { name: "Level 5 - Node 2.2.1.2.2" }
                  ]
                }
              ]
            },
            {
              name: "Level 3 - Node 2.2.2",
              children: [
                {
                  name: "Level 4 - Node 2.2.2.1",
                  children: [
                    { name: "Level 5 - Node 2.2.2.1.1" },
                    { name: "Level 5 - Node 2.2.2.1.2" }
                  ]
                },
                {
                  name: "Level 4 - Node 2.2.2.2",
                  children: [
                    { name: "Level 5 - Node 2.2.2.2.1" },
                    { name: "Level 5 - Node 2.2.2.2.2" }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

const GenealogyTreeDrillDown = () => {
  // State to manage which nodes are expanded
  const [expandedNodes, setExpandedNodes] = useState({});

  // Function to handle node click
  const handleNodeClick = (node) => {
    setExpandedNodes((prev) => ({
      ...prev,
      [node]: !prev[node]
    }));
  };

  // Render the tree
  return (
    <div style={{ height: '100vh' }}>
      <Tree
        data={treeData}
        orientation="vertical"
        translate={{ x: 100, y: 200 }}

        renderCustomNodeElement={(rd3tProps) => (
          <g>
            {console.log(`Node value --->`,rd3tProps)            }
            <circle r={10} fill="#ffcc00" stroke="#000" strokeWidth={2} onClick={()=>handleNodeClick(rd3tProps.nodeDatum?.name)}/>
            <text fill="#000" x="15" y="5">{rd3tProps.nodeDatum?.name}</text>
          </g>
        )}
      />
    </div>
  );
};



export default GenealogyTreeDrillDown;
