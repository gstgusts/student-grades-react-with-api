import { useEffect, useState } from 'react';
import './App.css';

interface Student {
    id: number;
    name: string;
    surname: string;
    code: string;
}

interface Author {
    id: number;
    name: string;
    bio: string;
}

function App() {
    const [students, setStudents] = useState<Student[]>();

    const [authors, setAuthors] = useState<Author[]>();

    useEffect(() => {
        populateStudentData();
        populateAuthorsData();
    }, []);

    const contents = students === undefined
        ? <p><em>Loading... Please refresh once the ASP.NET backend has started. See <a href="https://aka.ms/jspsintegrationreact">https://aka.ms/jspsintegrationreact</a> for more details.</em></p>
        : <table className="table table-striped" aria-labelledby="tableLabel">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Surname</th>
                    <th>Code</th>
                </tr>
            </thead>
            <tbody>
                {students.map(student =>
                    <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.surname}</td>
                        <td>{student.code}</td>
                    </tr>
                )}
            </tbody>
        </table>;

    const author_contents = authors === undefined
        ? <p><em>Loading... </em></p>
        : <table className="table table-striped" aria-labelledby="tableLabel">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Bio</th>
                </tr>
            </thead>
            <tbody>
                {authors.map(author =>
                    <tr key={author.id}>
                        <td>{author.id}</td>
                        <td>{author.name}</td>
                        <td>{author.bio}</td>
                    </tr>
                )}
            </tbody>
        </table>;

    return (
        <div>
            <h1 id="tableLabel">Weather forecast</h1>
            <p>This component demonstrates fetching data from the server.</p>
            {contents}
            {author_contents}
        </div>
    );

    async function populateStudentData() {
        const response = await fetch('https://localhost:7213/api/Students');
        if (response.ok) {
            const data = await response.json();
            setStudents(data);
        }
    }

    async function populateAuthorsData() {
        const response = await fetch('http://127.0.0.1:5000/api/authors?page=1&per_page=20');
        if (response.ok) {
            const data = await response.json();
            setAuthors(data.data);
        }
    }
}

export default App;