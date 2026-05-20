import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";

function Dashboard() {

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">

        <Header />

        <div className="card-container">

         <Card title="Total Orders" value="1200" />
         <Card title="Revenue" value="50,000" />
         <Card title="Active Users" value="450" />
         <Card title="Pending Deliveries" value="32" />

        </div>

        <div className="orders">

          <h2>Recent Orders</h2>

          <table>

            <tr>
              <th>Order</th>
              <th>Status</th>
            </tr>

            <tr>
              <td>#1234</td>
              <td>Delivered</td>
            </tr>

            <tr>
              <td>#5678</td>
              <td>Pending</td>
            </tr>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;