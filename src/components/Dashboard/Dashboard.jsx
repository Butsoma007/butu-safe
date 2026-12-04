import './Dashboard.css'
import { FaChevronDown, FaPlus } from 'react-icons/fa6'
import Button from '../Button/Button'
import { FiFilePlus } from 'react-icons/fi'
import { BsSearch } from 'react-icons/bs'
import { CiMenuKebab } from 'react-icons/ci'
import { IoFilter } from 'react-icons/io5'
import AccountSummary from '../AccountSummary/AccountSummary'

const Dashboard = ({
  cardNumber = "4329",
  expiry = "09/26",
  balance = "$16,531.54",
  spending = {
    total: "$37k",
    expenses: "Expenses for the month",
    categories: ["$22,548", "$12,432", "$16,864"],
    bars: [75, 55, 35]
  },

  available = {
    amount: "$4,682",
    planned: "Planned",
    other: "Other"
  },

  income = {
    amount: "$3,800",
    change: "16.4%",
    date: "Feb 12"
  },

  fitness = {
    amount: "$89",
    change: "21.8%",
    date: "Feb 18"
  }
}) => {

  const accountData = [
    {
      id: "banking",
      title: "Banking",
      balance: "$9,681.49",
      accounts: []
    },
    {
      id: "cash",
      title: "Cash & checking",
      balance: "$7,583.00",
      accounts: [
        {
          name: "WISE",
          balance: "$5,299.52"
        },
        {
          name: "Savings goal",
          balance: "$958.00"
        },
        {
          name: "Available balance",
          balance: "$7,602.15"
        }
      ]
    }
  ];

  return (
    <>
      <div className="container">
        <div className="header1">
          <h1>Good Morning, Butsoma!</h1>
          <Button btnName={"New Payment"} icon={<FaPlus />} width={"180px"} height={"40px"} bgColor={"#f2b90c"} />
        </div>
        <div className="header2">
          <div className="btn-r">
            <Button btnName={"Filter"} icon={<IoFilter />} width={"90px"} height={"15px"} bgColor={"whitesmoke"} fontSize={"13px"} />
            <Button btnName={"Last Month"} icon={<FaChevronDown />} width={"140px"} height={"15px"} bgColor={"whitesmoke"} fontSize={"13px"} />
            <Button btnName={"Explore"} icon={<FiFilePlus />} width={"110px"} height={"15px"} bgColor={"whitesmoke"} fontSize={"13px"} />
          </div>
          <div className="btn-l">
            <div className="search">
              <BsSearch size={20} />
              <input type="text" placeholder='Search...' />
            </div>
            <Button icon={<CiMenuKebab fill='#000' size={15} />} bgColor={"whitesmoke"} height={"15px"} />
          </div>
        </div>
        <div className="cont">
          <div className="main1">
            <div className="heading1">
              <h3>My Accounts</h3>
              <Button icon={<FaPlus size={12} />} btnName={"Add card"} bgColor={"rgba(206, 206, 206, 0.8)"} width={"120px"} height={"30px"} fontSize={"13px"} />
            </div>
            <div className="bank-card-wrapper">

              <div className="bank-card">

                <div className="card-purple">
                  <div className="card-dots">
                    <span></span>
                    <span></span>
                  </div>

                  <span className="card-holder">•••720</span>
                </div>

                <div className="card-details">

                  <div className="card-top">
                    <h3>VISA</h3>

                    <svg viewBox="0 0 24 24" className="contactless">
                      <path d="M8 5 Q15 12 8 19" />
                      <path d="M12 3 Q21 12 12 21" />
                      <path d="M16 1 Q27 12 16 23" />
                    </svg>
                  </div>

                  <div className="card-bottom">
                    <strong>•••• {cardNumber}</strong>
                    <span>{expiry}</span>
                  </div>

                </div>
              </div>

              <div className="net-worth">
                <div className="net-worth-label">
                  <span className="wallet-icon">▣</span>
                  <span>Net worth</span>
                </div>

                <strong>{balance}</strong>
              </div>
              <hr />
              <AccountSummary sections={accountData} />
            </div>
          </div>
          <div className="main2">
            <div className="heading2">
              <h3>Spending Plan</h3>
              <Button icon={<FaPlus size={12} />} btnName={"Add card"} bgColor={"rgba(206, 206, 206, 0.8)"} width={"120px"} height={"30px"} fontSize={"13px"} />
            </div>
            {/* SPENDING PLAN */}
            <section className="dashboard-card spending-card">
              <div className="spending-content">
                <div className="spending-total">
                  <strong>{spending.total}</strong>
                  <span>{spending.expenses}</span>
                </div>
                <div className="spending-categories">
                  {spending.categories.map((value, index) => (
                    <span key={index}>{value}</span>
                  ))}
                </div>

                <div className="spending-bars">
                  {spending.bars.map((height, index) => (
                    <div
                      key={index}
                      className={`spending-bar bar-${index + 1}`}
                      style={{ height: `${height}%` }}
                    />
                  ))}

                  <span className="spending-bubble">+10%</span>
                </div>

              </div>
            </section>

            {/* INCOME */}
            <section className="dashboard-card income-card">

              <div className="panel-heading">
                <span>Income</span>
                <span className="period">Past 30 days⌄</span>
              </div>

              <div className="metric-value">
                {income.amount}
              </div>

              <div className="metric-change">
                <span>↗</span> {income.change}
              </div>

              <div className="trend-chart">
                <svg viewBox="0 0 300 100" preserveAspectRatio="none">
                  <path
                    d="M0 90 C70 95 90 88 130 65 S220 15 300 12"
                    className="trend-line"
                  />
                </svg>
                <span className="trend-date">{income.date}</span>
              </div>

            </section>
          </div>
          <div className="main3">
            {/* AVAILABLE BALANCE */}
            <section className="dashboard-card balance-card">
              <div className="balance-gauge">
                <svg viewBox="0 0 200 155">
                  <path
                    className="gauge-track"
                    d="M 12 125 A 78 60 1 0 1 168 125"
                  />
                  <path
                    className="gauge-available"
                    d="M 12 125 A 78 78 0 0 1 100 25"
                  />
                  <path
                    className="gauge-planned"
                    d="M 112 28 A 78 78 0 0 1 167 83"
                  />
                  <path
                    className="gauge-other"
                    d="M 170 94 A 78 78 0 0 1 168 125"
                  />
                </svg>
                <div className="gauge-value">
                  <strong>{available.amount}</strong>
                  <span>Available</span>
                </div>
              </div>
              <div className="gauge-legend">
                <span><i className="dot available-dot" />Available</span>
                <span><i className="dot planned-dot" />{available.planned}</span>
                <span><i className="dot other-dot" />{available.other}</span>
              </div>
            </section>
            {/* FITNESS FIRST */}
            <section className="dashboard-card fitness-card">

              <div className="panel-heading">
                <span>Fitness first</span>
                <span className="period">Past 30 days⌄</span>
              </div>

              <div className="metric-value">
                {fitness.amount}
              </div>

              <div className="metric-change">
                <span>↗</span> {fitness.change}
              </div>

              <div className="trend-chart fitness-trend">
                <svg viewBox="0 0 300 100" preserveAspectRatio="none">
                  <path
                    d="M0 75 C75 85 100 80 140 65 S220 25 300 20"
                    className="trend-line"
                  />
                </svg>
                <span className="trend-date">{fitness.date}</span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard