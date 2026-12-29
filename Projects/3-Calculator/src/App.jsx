import style from './App.module.css';
function App(){
  return <div>
     <div className={style.container}>
      <div className={style.contentBox}>
        <input type="text" className={style.inputField}/>
        <div className="btnContainer">
          <button className={style.btn}>C</button>
          <button className={style.btn}>1</button>
          <button className={style.btn}>2</button>
          <button className={style.btn}>3</button>
          <button className={style.btn}>+</button>
          <button className={style.btn}>4</button>
          <button className={style.btn}>5</button>
          <button className={style.btn}>6</button>
          <button className={style.btn}>-</button>
          <button className={style.btn}>7</button>
          <button className={style.btn}>8</button>
          <button className={style.btn}>9</button>
          <button className={style.btn}>0</button>
          <button className={style.btn}>*</button>
          <button className={style.btn}>/</button>
          <button className={style.btn}>=</button>




        </div>
      </div>
     </div>
  </div>
}

export default App;