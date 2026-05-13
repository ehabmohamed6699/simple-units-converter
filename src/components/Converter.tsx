/* eslint-disable react-hooks/set-state-in-effect */
import {useEffect, useState} from 'react'
import {
  binaryToDecimal,
  binaryToHexadecimal,
  binaryToOctal,
  decimalToBinary,
  decimalToHexadecimal,
  decimalToOctal,
  hexadecimalToBinary,
  hexadecimalToDecimal,
  hexadecimalToOctal,
  octalToBinary,
  octalToDecimal,
  octalToHexadecimal,
} from '../logic/converters';

const Converter = () => {
    const [binaryValue, setBinaryValue] = useState('0');
    const [decimalValue, setDecimalValue] = useState(0);
    const [octalValue, setOctalValue] = useState('0');
    const [hexadecimalValue, setHexadecimalValue] = useState('0');
    const [updated, setUpdated] = useState('decimal');

    useEffect(() => {
        setBinaryValue(decimalToBinary(decimalValue));
        setOctalValue(decimalToOctal(decimalValue));
        setHexadecimalValue(decimalToHexadecimal(decimalValue));
    },[]);


    const changeBinaryHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        if(/^[01]+$/.test(e.target.value) || e.target.value === '') {
            setUpdated('binary');
            setBinaryValue(e.target.value);
        }
    }
    const changeOctalHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        if(/^[0-7]+$/.test(e.target.value) || e.target.value === '') {
            setUpdated('octal');
            setOctalValue(e.target.value);
        }
    }
    const changeHexadecimalHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        if(/^[0-9a-fA-F]+$/.test(e.target.value) || e.target.value === '') {
            setUpdated('hexadecimal');
            setHexadecimalValue(e.target.value);
        }
    }

    const convertHandler = () => {
        if(updated === 'binary') {
            setDecimalValue(binaryToDecimal(binaryValue));
            setOctalValue(binaryToOctal(binaryValue));
            setHexadecimalValue(binaryToHexadecimal(binaryValue));
        } else if(updated === 'decimal') {
            setBinaryValue(decimalToBinary(decimalValue));
            setOctalValue(decimalToOctal(decimalValue));
            setHexadecimalValue(decimalToHexadecimal(decimalValue));
        } else if(updated === 'octal') {
            setDecimalValue(octalToDecimal(octalValue));
            setBinaryValue(octalToBinary(octalValue));
            setHexadecimalValue(octalToHexadecimal(octalValue));
        } else if(updated === 'hexadecimal') {
            setDecimalValue(hexadecimalToDecimal(hexadecimalValue));
            setBinaryValue(hexadecimalToBinary(hexadecimalValue));
            setOctalValue(hexadecimalToOctal(hexadecimalValue));
        }
    }
  return (
    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full max-w-sm border p-8">
        {/* <legend className="fieldset-legend">Convert from any base to any base</legend> */}
        <h1 className='font-bold text-2xl'>Base Converter</h1>

        <label className="label">Binary</label>
        <input type="text" className="input" placeholder="01010101" value={binaryValue} onChange={(e) => changeBinaryHandler(e)} />

        <label className="label">Decimal</label>
        <input type="number" className="input" placeholder="85" value={decimalValue} onChange={(e) => {
            setUpdated('decimal');
            setDecimalValue(Number(e.target.value));
        }} />

        <label className="label">Octal</label>
        <input type="text" className="input" placeholder="125" value={octalValue} onChange={(e) => changeOctalHandler(e)} />

        <label className="label">Hexadecimal</label>
        <input type="text" className="input" placeholder="55" value={hexadecimalValue} onChange={(e) => changeHexadecimalHandler(e)} />

        <button className="btn btn-primary" onClick={convertHandler}>
            Convert
        </button>
    </fieldset>
  )
}

export default Converter