import { PersonalLanding } from "./sections";
import Nav from './components/Nav'

const App = () => (
  <main className="relative">
    <Nav />
    <section className="xl:padding-l wide:padding-r padding-b"><PersonalLanding /></section>
  </main>
);

export default App;