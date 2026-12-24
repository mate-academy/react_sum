import React from 'react';
import './App.scss';
import {Sum} from './components/Sum/Sum'

export const App = () => (
  <>
    <Sum a={2} b={3} />
    <Sum a={-5} b={5} />
    <Sum a={19} />
    <Sum b={5} />
    <Sum a={2} />
  </>
);
