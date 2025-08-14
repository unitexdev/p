// Projet Dolibarr Picking App
// URL Dolibarr par défaut : https://ext.unitexgroup.dz

import React, { useState } from 'react';

function App() {
  const [serverUrl, setServerUrl] = useState('https://ext.unitexgroup.dz');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [orders, setOrders] = useState([]);

  const login = async () => {
    try {
      const res = await fetch(`${serverUrl}/api/index.php/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login: username, password })
      });
      const data = await res.json();
      if (data.success && data.token) {
        setToken(data.token);
        fetchOrders(data.token);
      } else {
        alert('Login échoué');
      }
    } catch (err) {
      alert('Erreur connexion : ' + err.message);
    }
  };

  const fetchOrders = async (apiKey) => {
    try {
      const res = await fetch(`${serverUrl}/api/index.php/orders`, {
        headers: { 'DOLAPIKEY': apiKey }
      });
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      alert('Erreur récupération commandes : ' + err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      {!token ? (
        <div>
          <h2>Connexion Dolibarr</h2>
          <input value={serverUrl} onChange={e => setServerUrl(e.target.value)} placeholder="URL Serveur" /><br />
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Identifiant" /><br />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe" /><br />
          <button onClick={login}>Se connecter</button>
        </div>
      ) : (
        <div>
          <h2>Commandes à préparer</h2>
          <ul>
            {orders.map(order => (
              <li key={order.id}>Commande #{order.ref} - {order.total_ttc} €</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
