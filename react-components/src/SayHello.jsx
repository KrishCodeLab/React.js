function SayHello(){
  let fullname="Krunshna Govardhane"
  let number=121;
  let info=()=>{
    return "This is React Page ! We are learning Dynamic Components ! "
  }

  return <p>
    Message No {number}:I am {fullname}.<br></br>
    info:{info()}
  </p>
}

export default SayHello;