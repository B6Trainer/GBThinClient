import React, { useState } from 'react';
import './gtree.css'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Stack } from '@mui/material';

// Custom component for rendering the genealogy tree
const CustomGenealogyTree = ({ data }) => {
  // Store the nodes that are expanded
  const [expandedNodes, setExpandedNodes] = useState(new Set());
  const [expandAll, setExpandAll] = useState(false);

  // Toggle expansion of a node
  const handleNodeClick = (nodeName) => {
    setExpandedNodes((prev) => {
        const newExpandedNodes = new Set(prev);
        if (newExpandedNodes.has(nodeName)) {
            newExpandedNodes.delete(nodeName); // Collapse if already expanded
        } else {
            newExpandedNodes.add(nodeName); // Expand if not
        }
        return newExpandedNodes;
    });
   };


  const toggleExpandAll = () => {
    setExpandAll((prev) => !prev);
    setExpandedNodes(expandAll ? new Set() : new Set(data?.map(node => node.name)));
  };

  const colors = [
    '#b08e6c', // Level 0 (First level)
    '#b69160', // Level 2
    '#7c4c25', // Level 1

    '#442a19', // Level 3
    '#321912', // Level 4
    '#FFC0CB', // Level 5 (and so on...)
  ];
  

  const renderTree = (node, level = 0) => {
    const isExpanded = expandedNodes.has(node.name); // Check if node is expanded
    const nodeColor = colors[level] || '#FFFFFF';

    return (
        <div key={node.name} style={{ marginLeft: level * 20 }} className="tree-level">
            <div  className="tree-node"
                style={{
                    backgroundColor: nodeColor,
                    cursor: node.children.length > 0 ? 'pointer' : 'default',
                    fontWeight: 'bold',
                }}
                onClick={() => node.children.length > 0 && handleNodeClick(node.name)}
            >
                <>
                    <Stack direction={'row'}>
                        {`Level-${node.level} : `}
                        {node.name}
                        {node.children.length > 0 && (
                            <span style={{ marginLeft: 10 }} className="expand-toggle">
                                {/* [{isExpanded ? 'Collapse' : 'Expand'}] */}
                                {/* {isExpanded ? `Collapse` : `Expand `} */}
                                {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                            </span>
                        )}

                    </Stack>

                
                </>

            </div>
            {isExpanded && (
                <div className="children-container" style={{ marginLeft: 20 }}>
                    {node.children.map((child) => renderTree(child, level + 1))}
                </div>
            )}
        </div>
    );
};

  
  
  
  const renderVTree = (node) => {
    const isExpanded = expandedNodes.includes(node.name);
    return (
      <div className="tree-node" key={node.name}>
        <div className="node-content">
          <div
            className={`node ${node.children.length > 0 ? 'clickable' : ''}`}
            onClick={() => node.children.length > 0 && handleNodeClick(node.name)}
          >
            {node.level}
            {node.name}
            {node.children.length > 0 && (
              <span className="expand-toggle">
                {isExpanded ? ' [-]' : ' [+]'}
              </span>
            )}
          </div>
        </div>
        {isExpanded && node.children.length > 0 && (
          <div className="children">
            {node.children.map((child) => (
              <div className="child" key={child.name}>
                {renderVTree(child)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };


  return (
    <>

        {console.log(`Rendering Geneology Tree `,data)}
        <div
            style={{
                overflowY: 'auto',
                overflowX: 'auto',
                maxHeight: '1000px',
                whiteSpace: 'nowrap', // Prevent line breaks
                border: '1px solid #ccc',
                padding: '10px',
            }}
            >
        <div style={{ textAlign: 'start', marginBottom: '10px' }}>
            <span onClick={toggleExpandAll} style={{ cursor: 'pointer', fontSize: '18px' }}>
            {expandAll ? `Collapse Tree ` : `Expand Tree `}{expandAll ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </span>
        </div>
        {data.map((rootNode) => renderTree(rootNode))}
        </div>
        
    </>

  );
};


export default CustomGenealogyTree;
