import { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Avatar, Card, CardContent, Grid, Typography, Pagination, CardHeader, TextField, IconButton, Button, MenuItem, Select, FormControl, InputLabel, CircularProgress } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { fetchLinkedInStatus } from '../../api/linkedin';
import FilterListIcon from '@mui/icons-material/FilterList';
import { Link } from 'react-router-dom';
import {isLoginSuccessful} from '../../auth/checkAuth.js'
import Filters from './Filters';
import './Members.css';

const Members = () => {
    const [linkedinUsage, setLinkedinUsage] = useState({ count: 0, limit: 450 });

    useEffect(() => {
        const fetchUsage = async () => {
            try {
                const response = await fetch('http://localhost:4000/api/linkedin-usage');
                const data = await response.json();
                setLinkedinUsage(data);
            } catch (error) {
                console.error('Error fetching LinkedIn API usage:', error);
            }
        };
        fetchUsage();
    }, []);
    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [filters, setFilters] = useState({
        batch: [],
        school: [],
        branch: [],
        cgpaRange: [1, 10],
        alumniPortalRegistered: '',
        sortBy: '',
    });
    const [jumpPage, setJumpPage] = useState('');
    const [StudentData, setStudentData] = useState([]); // State to store fetched data
    const [linkedinLoading, setLinkedinLoading] = useState({});
    const [linkedinRole, setLinkedinRole] = useState({});
    const [linkedinError, setLinkedinError] = useState({});
    const handleCheckLinkedIn = async (collegeId, linkedinUrl) => {
        setLinkedinLoading(prev => ({ ...prev, [collegeId]: true }));
        setLinkedinError(prev => ({ ...prev, [collegeId]: '' }));
        setLinkedinRole(prev => ({ ...prev, [collegeId]: '' }));
        try {
            if (!linkedinUrl) {
                setLinkedinError(prev => ({ ...prev, [collegeId]: 'No LinkedIn URL found' }));
                setLinkedinLoading(prev => ({ ...prev, [collegeId]: false }));
                return;
            }
            try {
                const usageRes = await fetch('http://localhost:4000/api/linkedin-usage/increment', { method: 'POST' });
                const usageData = await usageRes.json();
                setLinkedinUsage(usageData);
                if (!usageData.success) {
                    toast.error(usageData.message || 'LinkedIn API monthly limit reached');
                    setLinkedinLoading(prev => ({ ...prev, [collegeId]: false }));
                    return;
                }
            } catch (usageErr) {
                toast.error('Failed to update LinkedIn API usage');
            }
            const result = await fetchLinkedInStatus(linkedinUrl, collegeId);
            if (result && result.experiences && result.experiences.length > 0) {
                const current = result.experiences.find(exp => exp.is_current) || result.experiences[0];
                setLinkedinRole(prev => ({ ...prev, [collegeId]: current.title + (current.company ? ` at ${current.company}` : '') }));
            } else {
                setLinkedinRole(prev => ({ ...prev, [collegeId]: 'No current role found' }));
            }
            if (result && result.dbUpdated) {
                toast.success('Updated job status in the database!');
            }
        } catch (err) {
            setLinkedinError(prev => ({ ...prev, [collegeId]: 'Failed to fetch LinkedIn status' }));
        } finally {
            setLinkedinLoading(prev => ({ ...prev, [collegeId]: false }));
        }
    };

    const itemsPerPage = 12;

    useEffect(() => {
        setPage(1); // Reset to page 1 whenever filters change
    }, [filters]);

    useEffect(() => {
        // Fetch data from API
        const fetchStudentData = async () => {
            try {
                const response = await fetch('http://localhost:4000/api/details'); // Replace with actual API endpoint
                const data = await response.json();
                setStudentData(data);
            } catch (error) {
                console.error('Error fetching student data:', error);
            }
        };
        fetchStudentData();
    }, []);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value.toLowerCase());
    };

    const handleDrawerToggle = () => {
        setDrawerOpen(!drawerOpen);
    };

    const handleJumpPageChange = (event) => {
        setJumpPage(event.target.value);
    };

    const handleJumpPage = () => {
        const pageNumber = Number(jumpPage);
        if (pageNumber > 0 && pageNumber <= totalPages) {
            setPage(pageNumber);
            setJumpPage('');
        }
    };

    const handleFilterApply = (appliedFilters) => {
        setFilters(appliedFilters);
    };

    const handleSortChange = (event) => {
        setFilters(prevFilters => ({
            ...prevFilters,
            sortBy: event.target.value
        }));
    };

    // Define the filter function
    const doesStudentMatchFilters = (student, filters) => {
        const matchBatch = filters.batch.length > 0 ? filters.batch.map(Number).includes(student.batch) : true;
        const matchSchool = filters.school.length > 0 ? filters.school.includes(student.school) : true;
        const matchBranch = filters.branch.length > 0 ? filters.branch.includes(student.branch) : true;
        const matchAlumniPortalRegistered = filters.alumniPortalRegistered
            ? student.alumniPortalRegistered === filters.alumniPortalRegistered
            : true;

        let matchCGPA = true;
        if (filters.cgpaRange[0] !== 1 || filters.cgpaRange[1] !== 10) {
            matchCGPA = student.cgpa >= filters.cgpaRange[0] && student.cgpa <= filters.cgpaRange[1];
        }
        return matchBatch && matchSchool && matchBranch && matchCGPA && matchAlumniPortalRegistered;
    };

    // Apply the filter function
    const filteredStudents = StudentData.filter(student => {
        const matchesFilters = doesStudentMatchFilters(student, filters);
        const matchesSearchTerm = student.name.toLowerCase().includes(searchTerm) || student.collegeId.toString().includes(searchTerm);
        return matchesFilters && matchesSearchTerm;
    });

    // Sorting logic
    const sortedStudents = filteredStudents.sort((a, b) => {
        if (filters.sortBy === 'cgpa') {
            return b.cgpa - a.cgpa;
        } else if (filters.sortBy === 'name') {
            return a.name.localeCompare(b.name);
        }
        return 0;
    });

    const totalPages = Math.ceil(sortedStudents.length / itemsPerPage);
    const displayedStudents = sortedStudents.slice((page - 1) * itemsPerPage, page * itemsPerPage);


    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />
            {isLoginSuccessful() ? (
                <div className="members-container">
                    <div className="search-filter-container">
                        <div className='search-sort-container'>
                            <TextField
                                variant="outlined"
                                placeholder="Search by name"
                                value={searchTerm}
                                onChange={handleSearchChange}
                                className="search-bar"
                            />
                            <FormControl variant="outlined" className="sort-select">
                                <InputLabel>Sort By</InputLabel>
                                <Select
                                    value={filters.sortBy}
                                    onChange={handleSortChange}
                                    label="Sort By"
                                >
                                    <MenuItem value=""><em>None</em></MenuItem>
                                    <MenuItem value="name">Name</MenuItem>
                                    <MenuItem value="cgpa">CGPA</MenuItem>
                                </Select>
                            </FormControl>
                            <Typography variant="subtitle1" style={{ marginLeft: 16, alignSelf: 'center', color: 'black' }}>
                                Count: {
                                    (filters.batch.length > 0 || filters.school.length > 0 || filters.branch.length > 0 || filters.cgpaRange[0] !== 1 || filters.cgpaRange[1] !== 10 || filters.alumniPortalRegistered || searchTerm)
                                        ? filteredStudents.length
                                        : StudentData.length
                                }
                            </Typography>
                        </div>

                        <div className='filter-container'>
                            <IconButton onClick={handleDrawerToggle}>
                                <FilterListIcon />
                            </IconButton>
                        </div>
                    </div>

                    <Grid container spacing={2}>
                        {displayedStudents.length > 0 ? (
                            displayedStudents.map((student) => (
                                <Grid item xs={12} sm={6} md={4} lg={3} key={student.collegeId} className="card-container">
                                    <Card className="card">
                                        <CardHeader
                                            className="card-header"
                                            avatar={<Avatar src={student.imageURL} />}
                                            action={student.alumniPortalRegistered && <CheckCircleIcon color="success" />}
                                            title={
                                                <Link to={`/members/${student.collegeId}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                                    {student.name}
                                                </Link>
                                            }
                                            subheader={`College ID: ${student.collegeId}`}
                                        />
                                        <CardContent className="card-content">
                                            <Typography variant="body2">Batch: {student.batch}</Typography>
                                            <Typography variant="body2">School: {student.school}</Typography>
                                            <Typography variant="body2">CGPA: {student.cgpa}</Typography>
                                            <div style={{ marginTop: 8 }}>
                                                <Button
                                                    variant="outlined"
                                                    size="small"
                                                    onClick={() => handleCheckLinkedIn(student.collegeId, student.linkedinUrl || student.LinkedIn)}
                                                    disabled={linkedinLoading[student.collegeId]}
                                                >
                                                    {linkedinLoading[student.collegeId] ? <CircularProgress size={18} /> : 'Check LinkedIn Job Status'}
                                                </Button>
                                            </div>
                                            {linkedinRole[student.collegeId] && (
                                                <Typography variant="body2" color="primary" style={{ marginTop: 4 }}>
                                                    {linkedinRole[student.collegeId]}
                                                </Typography>
                                            )}
                                            {linkedinError[student.collegeId] && (
                                                <Typography variant="body2" color="error" style={{ marginTop: 4 }}>
                                                    {linkedinError[student.collegeId]}
                                                </Typography>
                                            )}
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))
                        ) : (
                            <Typography variant="h6" color="textSecondary" align="center" style={{ width: '100%' }}>
                                No students match the selected filters.
                            </Typography>
                        )}
                    </Grid>

                    <div className="pagination-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
                        <Pagination
                            count={totalPages}
                            page={page}
                            onChange={handlePageChange}
                            variant="outlined"
                            shape="rounded"
                        />
                        <TextField
                            type="number"
                            variant="outlined"
                            placeholder="Jump to page"
                            value={jumpPage}
                            onChange={handleJumpPageChange}
                            className="jump-to-page"
                            style={{ marginLeft: 16 }}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleJumpPage}
                            className="button-go"
                            style={{ marginLeft: 8 }}
                        >
                            Go
                        </Button>
                        <div style={{ marginLeft: 'auto', fontWeight: 'bold', color: linkedinUsage.count >= linkedinUsage.limit ? 'red' : 'black' }}>
                            LinkedIn API usage: {linkedinUsage.count} / {linkedinUsage.limit} this month
                        </div>
                    </div>

                    <Filters open={drawerOpen} onClose={handleDrawerToggle} onApply={handleFilterApply} filters={filters} />
                </div>
            ) : (                
                window.location.href = '/login'
            )}
        </>
    );
};

export default Members;
