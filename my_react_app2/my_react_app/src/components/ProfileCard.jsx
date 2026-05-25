
export default function ProfileCard() {
  const name="Prathamesh Ghodmare";
  const age=21;
  const IsStudent=true;
  const hasFees=true;
  const City="Nagpur";
  const marks=98;
  return (
    <div>
      <h2>Name : {name}</h2>
      <p>Age: {age}</p>
      <p>Is Student ? : {IsStudent? "Currently Studying" : "Working Professional"}</p>
      <p>Has Fees ? : {hasFees && <button>Pay Fees</button>}</p>
      <p>Hello myself {name} from {City}</p>
      <p>Marks : {marks >= 40 ? "Pass" : "Fail"}</p>
    </div>
  )
}
