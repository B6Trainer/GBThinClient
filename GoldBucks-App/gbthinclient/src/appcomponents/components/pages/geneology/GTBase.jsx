import { useEffect } from 'react';
import GenealogyTree from './GenealogyTree';

// Dummy data for a 2-matrix genealogy tree with 5 levels
const initialTreeData = [{
    level: 1,
    name: 'GB000001',
    children: [
      {
        level: 2,
        name: 'GB000002',
        children: [
          {
            level: 3,
            name: 'Node 1.1',
            children: [
              {  level: 4,name: 'Node 1.1.1', children: [] },
              { level: 4,name: 'Node 1.1.2', children: [] },
            ],
          },
          {
            level: 3,
            name: 'Node 1.2',
            children: [
              { level: 4,name: 'Node 1.2.1', children: [] },
              { level: 4,name: 'Node 1.2.2', children: [] },
            ],
          },
        ],
      },
      {
        level: 2,
        name: 'GB000003',
        children: [
          {
            level: 3,
            name: 'Node 2.1',
            children: [
              { level: 4,name: 'Node 2.1.1', children: [] },
              { level: 4,name: 'Node 2.1.2', children: [] },
            ],
          },
          {
            level: 3,
            name: 'Node 2.2',
            children: [
              { level: 4,name: 'Node 2.2.1', children: [] },
              { level: 4,name: 'Node 2.2.2', children: [] },
            ],
          },
        ],
      },
    ],
  }
];

const compName='GTBase'
const GTBase = (props) => {

  const treeData=props?.treeData;
  


  let parsedData;
  try {
    parsedData = typeof treeData === 'string' ? JSON.parse(treeData) : treeData;
  } catch (error) {
    console.error("Error parsing tree data:", error);
    parsedData = {};
  }


  useEffect(() => {
    console.log(`${compName}: UseEffect[] initialising ...`); 

  }, [treeData]);

    return (
      <div>
        {/* <Stack
				my={5}
				direction={{ xs: 'row', sm: 'row' }}
				spacing={1}
				alignItems="center"
				justifyContent="space-between"
			>

                    <Typography
                        className='pageheader'
                        variant='h3'                        
                    >
                        {'Geneology Tree'}
                    </Typography>


		</Stack> */}
        {/* <CustomGenealogyTree data={initialTreeData} /> */}
        {parsedData && <GenealogyTree data={parsedData} />}
      </div>
    );
  };

export default GTBase;

