import { Card, Stack, Typography } from '@mui/material';
import React from 'react';
import Tree from 'react-d3-tree';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

const GenealogyTree = ({data}) => {

  const treeContainerStyles = {
    width: '100vw', // Full viewport width
    height: '100vh', // Full viewport height
    overflow: 'auto', // Allow both vertical and horizontal scroll only when needed
  };

    // Custom node rendering function
    const renderCustomNode = ({ nodeDatum, toggleNode }) => (
      <foreignObject width="200" height="150" x="-100" y="-50">
         <CustomNode nodeDatum={nodeDatum} toggleNode={toggleNode} />
      </foreignObject>
    );

    // Custom node rendering function
    // const renderCustomNode = ({ nodeDatum, toggleNode }) => (
    //   <g>
    //     {/* Custom shape */}
    //     {/* <circle r={15} fill="#b41c1c" stroke="black" strokeWidth="2"></circle> */}

    //     <Stack  component={Card}	p={1} 
		// 												direction="column" spacing={2} 
		// 										sx={{
		// 											overflow: 'visible',
		// 											transition: 'all 0.5s',
		// 											position: 'relative',
		// 											border: 2 ,
		// 											borderColor: 'primary.main',
		// 											'&:hover': {
		// 												transform: 'translateY(-10px)',
		// 											}

		// 										}}
		// 									>

    //                             {/* Custom node label (name) */}
    //                 <text fill="white" strokeWidth="1" x="20" y="5">
    //                   {nodeDatum.name}
    //                 </text>
              
    //                 {/* Add Expand/Collapse indicator */}
    //                 {nodeDatum.children && (
    //                   <text x="-20" y="20" fill="blue" onClick={toggleNode} style={{ cursor: 'pointer' }}>
    //                     {nodeDatum.__rd3t.collapsed ? '▶' : '▼'}
    //                   </text>
    //                 )}


    //     </Stack>
        

    //   </g>
    // );

  return (
    <div style={treeContainerStyles}>
      <Tree 
        data={data} 
        orientation="vertical" 
        pathFunc="step"
        zoomable={true} 
        scaleExtent={{ min: 0.5, max: 2 }} // Allow zooming out more on mobile
        nodeSize={{ x: 210, y: 200 }} // Adjust node size to add space between nodes
        renderCustomNodeElement={renderCustomNode} // Custom node rendering
        translate={{ x: window.innerWidth / 2, y: 50 }} // Center the tree horizontally on load
      />
    </div>
  );
};


const levelBGcolors = [
  '#00ffff', // Level 0 (First level)
  '#67ffff', // Level 1
  '#a3ffff', // Level 2

  '#d4ffff', // Level 3
  '#aeb8f8', // Level 4
  '#ceb8f8', // Level 5
  '#deb8f8', // Level 6
  '#eeb8f8', // Level 7
  '#ddfbcd', // Level 8
  '#cdfbdd', // Level 9
  '#adfbfd', // Level 10
  '#ffef00', // Level 11
  '#ffc700', // Level 12
];
const CustomNode = ({ nodeDatum, toggleNode }) => {

  const nodeColor = levelBGcolors[nodeDatum.level] || '#b69160';

  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '5px',
        borderRadius: '5px',
        minWidth: '150px',
        textAlign: 'center',
        backgroundColor: nodeColor,//nodeDatum.backgroundColor || '#b69160', // Different colors for different nodes
        cursor: nodeDatum.children ? 'pointer' : 'default',
      }}
      onClick={toggleNode}
    >
      {/* <h4>{nodeDatum.name}</h4> */}
      <Typography ml={1} textAlign="center" color='primary.hint' variant="h3">
          {nodeDatum.nodeId}
			</Typography>
      <Typography ml={1} textAlign="center"  variant="subtitle1">
          {`Level-${nodeDatum.level}`}
			</Typography>

      

      {nodeDatum.attributes && (
        <div>
          {Object.entries(nodeDatum.attributes).map(([key, value]) => (
            <div key={key}>
              <strong>{key}</strong>: {value}
            </div>
          ))}
        </div>
      )}
      {/* Display collapse/expand button if the node has children */}
      {nodeDatum.children && (
        <div style={{ marginTop: '1px' }}>
          {/* {nodeDatum.__rd3t.collapsed ? 'Expand' : 'Mimimise'} */}
          {nodeDatum.__rd3t.collapsed  ? <ExpandMoreIcon /> : <ExpandLessIcon />}
        </div>
      )}
    </div>
  );
};




export default GenealogyTree;
