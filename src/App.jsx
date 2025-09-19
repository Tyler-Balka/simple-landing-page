import '../src/styles/App.css'
import logo from '../src/assets/logo.svg'
import illustration from '../src/assets/illustration-mockups.svg'
import favicon from '../src/assets/favicon-32x32.png'

export default function App() {
  return (
    <div className='app-container'>
      <div className='logo'>
        <img src={logo} alt="Logo" />
      </div>
      <div className='content'>
        <img src={illustration} alt="Illustration" />
        <div className='text-section'>
          <h1>Build The Community Your Fans Will Love</h1>
          <p>
            Huddle re-imagines the way we build communities. You have a voice, but so does your audience. 
            Create connections with your users as you engage in genuine discussion.
          </p>
          <button>Register</button>
        </div>
      </div>
      {/*<div className='footer'>
        <img src={favicon} alt="Favicon" />
      </div>*/}
    </div>
  )
}
