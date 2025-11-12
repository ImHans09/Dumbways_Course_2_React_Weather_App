import './App.css';
import { WeatherForm } from './components/WeatherApp';

function App() {
  return (
    <>
      <div className='w-full max-w-6xl max-h-full flex flex-col items-center gap-8 py-8 px-6'>
        <h1 className='text-5xl font-bold text-slate-900'>Weather App</h1>
        <WeatherForm />
      </div>
    </>
  );
}

export default App;