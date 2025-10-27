import * as React from 'react';


const compName='PublicDashboard';
export default function PublicDashboard() {
  return (
      <>

      
      <div className="landing-page" style={{flexDirection: 'column'}}>
            <Menu/>
            <SubMenu/>
            <GoldSlotBox/>
            <GoldSlotBox/>
        
      </div>
      </>
  );
}

function GoldSlotBox(props) {
	return (
    <>
      
          <div className="Rectangle3" style={{ width: 206.81, height: 116.95,background: 'rgba(255, 255, 255, 0.05)', borderRadius: 25}} >
            <div className="TopUpLevelGoldSlot" style={{ textAlign: 'center'}}>
            <span style={{ color: '#FFD600', fontSize: '16.69px', fontFamily: 'Inter', fontWeight: 600, textTransform: 'capitalize', wordWrap: 'break-word' }}>
              Top up level<br />
            </span>
            <span style={{ color: '#42FF00', fontSize: '24px', fontFamily: 'Inter', fontWeight: 900, textTransform: 'capitalize', wordWrap: 'break-word' }}>
              Gold Slot
            </span>

            </div>
          </div>
      
                {/* <div className="Group7" style={{width: 206.81, height: 116.95, left: 630.73, top: 402.53, position: 'absolute'}}>
          <div className="Rectangle3" style={{width: 206.81, height: 116.95, left: 0, top: 0, position: 'absolute', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 25}} />
          <div className="TopUpLevelGoldSlot" style={{width: 136.62, height: 49.95, left: 35.09, top: 34.11, position: 'absolute', textAlign: 'center'}}><span style="color: '#FFD600', fontSize: 16.69, fontFamily: 'Inter', fontWeight: '600', textTransform: 'capitalize', wordWrap: 'break-word'">Top up level<br/></span><span style="color: '#42FF00', fontSize: 24, fontFamily: 'Inter', fontWeight: '900', textTransform: 'capitalize', wordWrap: 'break-word'">Gold Slot</span></div>
        </div>
        <div className="Group8" style={{width: 206.81, height: 116.95, left: 870.46, top: 402.53, position: 'absolute'}}>
          <div className="Rectangle3" style={{width: 206.81, height: 116.95, left: 0, top: 0, position: 'absolute', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 25}} />
          <div className="TopUpLevelGoldSlot" style={{width: 136.62, height: 49.95, left: 35.09, top: 34.11, position: 'absolute', textAlign: 'center'}}><span style="color: '#FFD600', fontSize: 16.69, fontFamily: 'Inter', fontWeight: '600', textTransform: 'capitalize', wordWrap: 'break-word'">Top up level<br/></span><span style="color: '#42FF00', fontSize: 24, fontFamily: 'Inter', fontWeight: '900', textTransform: 'capitalize', wordWrap: 'break-word'">Gold Slot</span></div>
        </div>
        <div className="Group9" style={{width: 206.81, height: 116.95, left: 1110.19, top: 402.53, position: 'absolute'}}>
          <div className="Rectangle3" style={{width: 206.81, height: 116.95, left: 0, top: 0, position: 'absolute', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 25}} />
          <div className="TopUpLevelGoldSlot" style={{width: 136.62, height: 49.95, left: 35.09, top: 34.11, position: 'absolute', textAlign: 'center'}}><span style="color: '#FFD600', fontSize: 16.69, fontFamily: 'Inter', fontWeight: '600', textTransform: 'capitalize', wordWrap: 'break-word'">Top up level<br/></span><span style="color: '#42FF00', fontSize: 24, fontFamily: 'Inter', fontWeight: '900', textTransform: 'capitalize', wordWrap: 'break-word'">Gold Slot</span></div>
        </div> */}
    
    </>
	);
}

function Menu(props) {
	return (
    <>
      <div className="Frame1" style={{width: 202, height: 42, paddingTop: 10, paddingBottom: 10, paddingLeft: 10, paddingRight: 20, background: 'rgba(255, 255, 255, 0.05)', borderRadius: 5, backdropFilter: 'blur(10px)', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div className="Frame2" style={{width: 18, height: 18, position: 'relative'}}>
          <div className="Group" style={{width: 13.39, height: 12.56, left: 2.30, top: 2.72, position: 'absolute'}}>
            <div className="Vector" style={{width: 13.39, height: 11.48, left: 0, top: 0, position: 'absolute', background: '#FFD600'}}></div>
            <div className="Vector" style={{width: 4.78, height: 4.78, left: 5.02, top: 3.59, position: 'absolute', background: '#FFD600'}}></div>
            <div className="Vector" style={{width: 1.67, height: 1.67, left: 7.53, top: 10.88, position: 'absolute', background: '#FFD600'}}></div>
            <div className="Vector" style={{width: 1.67, height: 1.67, left: 4.18, top: 10.88, position: 'absolute', background: '#FFD600'}}></div>
          </div>
        </div>
        <div className="Dashboard" style={{color: 'white', fontSize: 12, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>Dashboard</div>
      </div>
       
    
    </>
	);
}

function SubMenu(props) {
	return (
    <>
          <div className="ComponentMenu" style={{
           background: 'rgba(255, 255, 255, 0.05)',
           borderRadius: 5, backdropFilter: 'blur(10px)', flexDirection: 'column',
           
           gap: 1, display: 'flex'}}>
            <div className="Vector1" style={{width: 4, height: 7, transform: 'rotate(-90deg)', transformOrigin: '0 0', borderRadius: 1, border: '1px white solid'}}>

            </div>
            
            <div className="Frame6" style={{padding: 10, background: '#060708',
               borderRadius: 66, border: '1px #FFD700 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
              <div className="Frame2" style={{width: 18, height: 18, position: 'relative'}}>
                <div className="Group" style={{width: 13.39, height: 12.56,  position: 'relative'}}>
                  <div className="Vector" style={{width: 13.39, height: 11.48, position: 'relative', background: '#FFD600'}}></div>
                </div>
              </div>
              <div className="Team" style={{width: 120, color: 'white', fontSize: 12, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>Partners</div>
            </div>

            <div className="Frame7" style={{padding: 10, background: '#060708', borderRadius: 66, justifyContent: 'flex-start', 
              alignItems: 'center', gap: 10, display: 'inline-flex'}}>
              <div className="Frame2" style={{width: 18, height: 18, position: 'relative'}}>
                <div className="Group" style={{width: 13.39, height: 12.56, position: 'relative'}}>
                  <div className="Vector" style={{width: 13.39, height: 11.48, position: 'relative', background: '#FFD600'}}></div>
                </div>
              </div>
              <div className="Team" style={{width: 120, color: 'white', fontSize: 12, fontWeight: '600', wordWrap: 'break-word'}}>Generation</div>
            </div>
          </div>
       
    
    </>
	);
}


function IncomeBox(props) {
	return (
    <>
          <div className="Frame41" style={{width: 1015, padding: 20, left: 366, top: 1698.86, position: 'absolute', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'inline-flex'}}>
            <div className="Frame40" style={{padding: 20, background: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, backdropFilter: 'blur(20px)', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div className="Frame36" style={{width: 269, justifyContent: 'flex-start', alignItems: 'center', gap: 48, display: 'inline-flex'}}>
                <div className="Frame35" style={{width: 163, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 23, display: 'inline-flex'}}>
                  <div className="DirectIncome" style={{alignSelf: 'stretch', color: 'white', fontSize: 24, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>Direct Income</div>
                  <div className="00Usdt" style={{width: 181, color: '#42FF00', fontSize: 24, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>5124.00 USDT</div>
                </div>
              </div>
            </div>
            <div className="Frame46" style={{padding: 20, background: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, backdropFilter: 'blur(20px)', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div className="Frame36" style={{width: 269, justifyContent: 'flex-start', alignItems: 'center', gap: 48, display: 'inline-flex'}}>
                <div className="Frame35" style={{width: 163, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 23, display: 'inline-flex'}}>
                  <div className="DirectIncome" style={{alignSelf: 'stretch', color: 'white', fontSize: 24, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>Direct Income</div>
                  <div className="00Usdt" style={{width: 181, color: '#42FF00', fontSize: 24, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>5124.00 USDT</div>
                </div>
              </div>
            </div>
            <div className="Frame45" style={{padding: 20, background: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, backdropFilter: 'blur(20px)', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div className="Frame36" style={{width: 269, justifyContent: 'flex-start', alignItems: 'center', gap: 48, display: 'inline-flex'}}>
                <div className="Frame35" style={{width: 163, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 23, display: 'inline-flex'}}>
                  <div className="DirectIncome" style={{alignSelf: 'stretch', color: 'white', fontSize: 24, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>Direct Income</div>
                  <div className="00Usdt" style={{width: 181, color: '#42FF00', fontSize: 24, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>5124.00 USDT</div>
                </div>
              </div>
            </div>
            <div className="Frame44" style={{padding: 20, background: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, backdropFilter: 'blur(20px)', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div className="Frame36" style={{width: 269, justifyContent: 'flex-start', alignItems: 'center', gap: 48, display: 'inline-flex'}}>
                <div className="Frame35" style={{width: 163, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 23, display: 'inline-flex'}}>
                  <div className="DirectIncome" style={{alignSelf: 'stretch', color: 'white', fontSize: 24, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>Direct Income</div>
                  <div className="00Usdt" style={{width: 181, color: '#42FF00', fontSize: 24, fontFamily: 'Inter', fontWeight: '600', wordWrap: 'break-word'}}>5124.00 USDT</div>
                </div>
              </div>
            </div>
          </div>
    
    </>
	);
}


