function AppInfo2(){
  let time= new Date()
  return<div className="mt-2">
      <h4>Today : {time.toLocaleDateString()} : </h4>
      <h4>Time : {time.toLocaleTimeString()}</h4>
  </div>
}

export default AppInfo2;