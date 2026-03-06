import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard'; // Will create next
import './index.css';

function App() {
    return (
        <AuthProvider>
            <Layout>
                <Dashboard />
            </Layout>
        </AuthProvider>
    );
}

export default App;
