import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Typography } from '@mui/material';
import { Avatar, Box, Divider, Paper, Tooltip } from '@mui/material';
import profile_default from '../../assets/profile_default.png';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import LanguageIcon from '@mui/icons-material/Language';
import WorkIcon from '@mui/icons-material/Work';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import PageNotFound from '../PageNotFound/PageNotFound';
import './Dashboard.css';

export default function Dashboard() {
    const { id } = useParams();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch student data from the API
        const fetchStudentData = async () => {
                       try {
                const response = await fetch(`http://localhost:4000/api/details`);
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const data = await response.json();
                const student = data.find(student => student.collegeId === id);
                if (!student) {
                    throw new Error('Student not found');
                }
                setStudent(student);
            } catch (error) {
                console.error(error);
                setStudent(null);
            } finally {
                setLoading(false);
            }
        };

        fetchStudentData();
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!student) {
        return <PageNotFound />;
    }

    return (
        <div className='main_Container'>
            <Box className='container' sx={{ background: 'linear-gradient(to bottom, grey,#404020)' }}>
                <Paper className='paper_1' elevation={10} sx={{ borderRadius: '16px' }}>
                    {student.alumniPortalRegistered === 'Yes' && (
                        <Tooltip title={'Verified'}>
                            <VerifiedRoundedIcon sx={{ float: "right", color: 'green' }} />
                        </Tooltip>
                    )}
                    <Avatar src={student.imageURL ? student.imageURL : profile_default} className='avatar_profile' />
                    <Typography fontWeight={800} marginTop={'20px'} marginBottom={'20px'} textAlign={'center'} width={270} textOverflow={'ellipsis'}>
                        {student.name}
                    </Typography>
                    <Divider />
                    <Typography component={'h2'} textAlign={'left'} fontWeight={400} fontSize={'16px'} margin={'14px 0px 12px 14px'}>
                        <b>Student ID :</b> <span>{student.collegeId}</span>
                    </Typography>
                    <Typography component={'h2'} textAlign={'left'} fontWeight={400} fontSize={'16px'} margin={'0px 0px 12px 14px'}>
                        <b>School :</b> {`${student.school}`}
                    </Typography>
                    <Typography component={'h2'} textAlign={'left'} fontWeight={400} fontSize={'16px'} margin={'0px 0px 12px 14px'}>
                        <b>Branch :</b> {`${student.branch}`}
                    </Typography>

                    <Box display={'flex'} flexDirection={'row'} justifyContent={'space-evenly'} marginTop={'15px'}>
                        {student.website && <a href={student.website} style={{ color: "#000" }}><LanguageIcon /></a>}
                        {student.twitter && <a href={student.twitter} style={{ color: "#50abf1" }}><TwitterIcon /></a>}
                        {student.linkedinUrl && <a target='_blank' href={`https://www.${student.linkedinUrl}`} style={{ color: "#0a66c2" }}><LinkedInIcon /></a>}
                    </Box>
                </Paper>

                <Paper className='paper_2' elevation={9} sx={{ borderRadius: '16px' }}>
                    <Box>
                        <Typography fontSize={'23px'} fontWeight={400} color={'#aaaaaa'} className='headings'>
                            <AccountCircleIcon sx={{ color: 'blue', fontSize: "32px" }} />
                            <span style={{ marginLeft: '15px' }}>Personal Information </span>
                        </Typography>
                        <Box className='box'>
                            <Typography fontWeight={500} className='typo_1'>Born On</Typography>
                            <Typography fontWeight={300} className='typo_2'>{student.dob}</Typography>
                        </Box>

                        <Box className='box'>
                            <Typography fontWeight={500} className='typo_1'>Gender</Typography>
                            <Typography fontWeight={300} className='typo_2'>{student.gender}</Typography>
                        </Box>

                        <Box className='box'>
                            <Typography fontWeight={500} className='typo_1'>Personal E-Mail</Typography>
                            <Typography fontWeight={300} className='typo_2' sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{student.personalEmailId}</Typography>
                        </Box>

                        <Box className='box'>
                            <Typography fontWeight={500} className='typo_1'>College E-Mail</Typography>
                            <Typography fontWeight={300} className='typo_2' sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{student.collegeEmailId}</Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ margin: '10px 0px' }} />

                    <Box>
                        <Typography fontSize={'23px'} fontWeight={400} color={'#aaaaaa'} className='headings'>
                            <SchoolRoundedIcon sx={{ color: 'red', fontSize: "32px" }} />
                            <span style={{ marginLeft: '15px' }}>Education Details</span>
                        </Typography>
                        <Typography component={'h1'} fontWeight={500} sx={{ margin: '20px 0px 0px 30px' }}>
                            SRM UNIVERSITY, Andhra Pradesh
                        </Typography>
                        <Typography component={'h1'} fontWeight={300} sx={{ margin: '10px 0px 0px 30px' }}>
                            {`${student.program} - ${student.branch}  ${student.batch}`}
                        </Typography>
                        <Typography component={'h1'} fontWeight={300} sx={{ margin: '10px 0px 0px 30px' }}>
                            <span style={{ fontWeight: 500 }}>Roll No : </span> {student.collegeId}
                        </Typography>
                    </Box>

                    <Divider sx={{ margin: '10px 0px' }} />

                    <Box>
                        <Typography fontSize={'23px'} fontWeight={400} color={'#aaaaaa'} className='headings'>
                            <ContactPhoneIcon sx={{ color: 'green', fontSize: "32px" }} />
                            <span style={{ marginLeft: '15px' }}>Contact Details </span>
                        </Typography>

                        <Box className='box'>
                            <Typography fontWeight={500} className='typo_1'>Mobile</Typography>
                            <Typography fontWeight={300} className='typo_2'>{student.mobileNumber}</Typography>
                        </Box>

                        <Box className='box'>
                            <Typography fontWeight={500} className='typo_1'>Home Town</Typography>
                            <Typography fontWeight={300} className='typo_2'>{student.homeTown}</Typography>
                        </Box>

                        <Box className='box'>
                            <Typography fontWeight={500} className='typo_1'>Residential Address</Typography>
                            <Typography fontWeight={300} className='typo_2'>{student.residentialAddress}</Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ margin: '10px 0px' }} />

                    <Box>
                        <Typography fontSize={'23px'} fontWeight={400} color={'#aaaaaa'} className='headings'>
                            <WorkIcon sx={{ color: 'crimson', fontSize: "32px" }} />
                            <span style={{ marginLeft: '15px' }}>Profession Details </span>
                        </Typography>

                        <Box className="work_box">
                            <div className='experience_Obj'>
                                <Typography fontWeight={400} sx={{ fontSize: "17px" }}>{`Company - ${student.placementCompanyDetails}`}</Typography>
                                <Typography fontWeight={300}></Typography>
                                <Typography fontWeight={500}></Typography>
                                <Typography fontWeight={500}></Typography>
                            </div>
                        </Box>
                    </Box>
                </Paper>
            </Box>
        </div>
    );
}
