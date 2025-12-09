import ListGroup from "./components/ListGroup";
import Button from "./components/Button";
import Alert from "./components/Alert";
import { useState } from "react";

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  const [alertVisible, setAlertVisible] = useState(false);
  return (
    <>
      <div>
        <ListGroup items={items} heading="Cities" />
      </div>
      <div>
        {alertVisible && <Alert onclose={() => setAlertVisible(false)}></Alert>}
      </div>
      <div>
        <Button onClick={() => setAlertVisible(true)}> My button</Button>
      </div>
    </>
  );
}

export default App;
