import React, { useState, Suspense, use } from "react";
import styled from "styled-components";
import { fetchMessage } from "../utils/fakeApi";
import ErrorBoundary from "../ErrorBoundary";

const Wrapper = styled.div`
  padding: 20px;
  text-align: center;
  font-family: "Montserrat", sans-serif;
`;

const Title = styled.h2`
  font-size: 24px;
  margin-bottom: 15px;
  color: #2c3e50;
`;

const Message = styled.p`
  font-size: 18px;
  margin: 15px 0;
  color: #333;
`;

const Button = styled.button`
  background: ${(props) => (props.$primary ? "#3498db" : "#e74c3c")};
  color: white;
  border: none;
  padding: 10px 20px;
  margin: 5px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    opacity: 0.85;
  }
`;

function MessageView({ promise }) {
  const text = use(promise);
  return <Message>{text}</Message>;
}

const MessageComponent = () => {
  const [promise, setPromise] = useState(() => fetchMessage(true));

  return (
    <Wrapper>
      <Title>Async Message Demo</Title>
      <div>
        <Button $primary onClick={() => setPromise(fetchMessage(true))}>
          Success
        </Button>
        <Button onClick={() => setPromise(fetchMessage(false))}>
          Error
        </Button>
      </div>

      <ErrorBoundary>
        <Suspense fallback={<p>Loading...</p>}>
          <MessageView promise={promise} />
        </Suspense>
      </ErrorBoundary>
    </Wrapper>
  );
};

export default MessageComponent;