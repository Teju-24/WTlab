import React from "react";
import "./App.css";
class App extends React.Component {
    constructor() {
        super();
        this.state = {
            issues:[], 
            issue:"",
            status:"Open"
        };
    }
    async componentDidMount() {
        const response = await fetch("API_URL");
        const data = await response.json();
        this.setState({
            issues:data
        });
    }
    addIssue(e) {
        e.preventDefault();
        var issues = this.state.issues;
        issues.push({
            id: issues.length + 1,
            issue: this.state.issue,
            status: this.state.status
        });
        this.setState({
            issues:issues,
            issue:""
        });
    }
    render() {
        var self = this;
        return (
            <div>
                <h1>Issue Tracker</h1>
                <h2>Issue Details</h2>
                <table border="1">
                    <tbody>
                        <tr>
                            <th>ID</th>
                            <th>Issue</th>
                            <th>Status</th>
                        </tr>
                        {
                            this.state.issues.map(function(issue) {
                                return (
                                    <tr key={issue.id}>
                                        <td>{issue.id}</td>
                                        <td>{issue.issue}</td>
                                        <td>{issue.status}</td>
                                    </tr>
                                );
                            })
                        }
                    </tbody>
                </table>
                <h2>Add Issue</h2>
                <form onSubmit={function(e) {
                    self.addIssue(e);
                }}>
                    Issue: 
                    <input
                        type="text"
                        value={this.state.issue}
                        onChange = {function(e) {
                            self.setState({
                                issue:e.target.value
                            });
                        }}
                    />
                    <br></br>
                    Status: 
                    <select 
                        value={this.state.status}
                        onChange={function(e) {
                            self.setState({
                                status:e.target.value
                            });
                        }}
                    >
                        <option>Open</option>
                        <option>Closed</option>
                    </select>
                    <br></br>
                    <button type="submit">Add Issue</button>
                </form>
            </div>
        );
    }
}
export default App;
