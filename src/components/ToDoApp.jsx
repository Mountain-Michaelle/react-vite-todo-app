import { useState } from 'react';
import '../../src/assets/css/todo.css';
import {ThemeProvider} from 'styled-components';

import { theme, GlobalStyles, Container,
     Page, Nav, Brand, BrandDot, NavLinks, NavLink, Hamburger} from './../assets/styles/style';



export default function ToDoApp(){
    const [text, setText] = useState("")
    const [todos, setTodos] = useState([])
    const [menuOpen, setMenuOpen] = useState(false)

    console.log(menuOpen)

    const addTask = () => {
        const value = text.trim()

           if(!value) return;

        setTodos((prev) => [{id: Date.now(), title:value, done:false}, ...prev])
        setText("")
    }

    // console.log(todos)

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("You submitted: ", text)
    }


    return(    
    <ThemeProvider theme={theme}>
        <Page>
        <GlobalStyles />
         
            <Container >                   
            {/** Navigation Bar */}
            <Nav>

             <Brand><BrandDot />ToDoApp</Brand>
             <Hamburger onClick={() => setMenuOpen((prev) => !prev)}> Menu</Hamburger>
     
            <NavLinks $open={menuOpen}>
                <NavLink href="#docs">Docs</NavLink>
                <NavLink href="#docs">Get Started</NavLink>
                <NavLink href="#docs">Docs</NavLink>
            </NavLinks>

            </Nav>

                <h1>To Do App</h1>
                
                <form onSubmit={handleSubmit} className="todo-input">
                    <input type='text' placeholder="Add your to do"
                    value={text}
                    onChange={(e) => setText(e.target.value)} />
                    <button onClick={addTask}>Submit</button>
                </form>


                <ul>
                    {
                        todos.map(todo => (
                            <li key={todo.id}>{todo.title}</li>
                        ))
                    }
                </ul>
            </Container> 
        </Page>

       
    </ThemeProvider>
    
)
}