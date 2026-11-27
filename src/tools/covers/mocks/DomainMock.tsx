import { Chip } from "@/components/ui/DesignSystem";

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="cover-mock"><header><strong>{title}</strong><span>SAMPLE DATA</span></header>{children}</div>;
}
function Store() {
  return <Shell title="Smart Store"><div className="mock-store"><section><h3>Discover products</h3><div className="mock-products">{["A","B","C","D"].map((item,index)=><div className="mock-product" key={item}><div className="mock-product-image">{item}</div><strong>Product {item}</strong><small>${(index+1)*10}.00</small><span>Add to cart</span></div>)}</div></section><aside><h3>Your cart</h3><p>Product A <b>$10.00</b></p><p>Product B <b>$20.00</b></p><hr/><p>Subtotal <b>$30.00</b></p><Chip>In stock</Chip></aside></div></Shell>;
}
function Bank() {
  return <Shell title="Bank Management"><div className="mock-bank"><aside><b>Overview</b><span>Accounts</span><span>Transfers</span><span>Transactions</span></aside><section><h3>Account overview</h3><div className="mock-stat-row"><div>Available balance<strong>$12,500.00</strong></div><div>Savings balance<strong>$4,800.00</strong></div></div><h3>Accounts</h3><table><thead><tr><th>Account</th><th>Type</th><th>Balance</th></tr></thead><tbody><tr><td>•••• 4821</td><td>Checking</td><td>$12,500</td></tr><tr><td>•••• 7390</td><td>Savings</td><td>$4,800</td></tr></tbody></table><div className="mock-form">New transfer <span>Recipient account</span><span>Amount</span><b>Continue →</b></div></section></div></Shell>;
}
function Cinema() {
  return <Shell title="Cinema Booking"><div className="mock-cinema"><aside><h3>Showtimes</h3>{["12:30", "15:00", "18:30", "21:00"].map(time=><p key={time}>Film [Title] <b>{time}</b></p>)}</aside><section><h3>Select your seats</h3><div className="mock-screen">SCREEN</div><div className="mock-seats">{Array.from({length:48},(_,index)=><span key={index} className={index===19||index===20 ? "selected" : index%11===0 ? "booked" : ""}/>)}</div><p>□ Available &nbsp; ■ Selected &nbsp; ▪ Booked</p></section></div></Shell>;
}
function Clinic() {
  return <Shell title="Clinic Dashboard"><div className="mock-clinic"><div className="mock-clinic-title"><h3>Weekly appointments</h3><Chip>Dr. [Name] ▾</Chip></div><div className="mock-calendar">{["MON","TUE","WED","THU","FRI"].map(day=><div key={day}><strong>{day}</strong><span>09:00<br/>Patient #1042</span><span>11:30<br/>Appointment</span><span>14:00<br/>Patient #1051</span></div>)}</div><h3>Patients</h3><table><thead><tr><th>Patient</th><th>Appointment</th><th>Status</th></tr></thead><tbody><tr><td>Patient #1042</td><td>09:00</td><td>Scheduled</td></tr><tr><td>Patient #1051</td><td>14:00</td><td>Scheduled</td></tr></tbody></table></div></Shell>;
}
export function DomainMock({ slug }: { slug: string }) {
  switch (slug) { case "smart-store": return <Store/>; case "bank-management": return <Bank/>; case "cinema-system": return <Cinema/>; case "hospital-clinics": return <Clinic/>; default: return <Shell title="Project dashboard"><p>[Project interface]</p></Shell>; }
}
