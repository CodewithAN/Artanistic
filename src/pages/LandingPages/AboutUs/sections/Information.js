// @mui material components
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

// Material Kit 2 React components
import MKBox from 'components/MKBox';

import AN from 'assets/images/AN.jpg';
// Material Kit 2 React examples
import DefaultInfoCard from 'examples/Cards/InfoCards/DefaultInfoCard';
import CenteredBlogCard from 'examples/Cards/BlogCards/CenteredBlogCard';

function Information() {
  return (
    <MKBox component="section" py={12}>
      <Container>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} lg={6}>
            <Grid container justifyContent="flex-start">
              <Grid item xs={12} md={6}>
                <MKBox mb={5}>
                  <DefaultInfoCard
                    title="Reliable"
                    description="
                    Indeed, I prides itself on being a reliable partner for all your design needs. I understand the importance of reliability when it comes to delivering high-quality design solutions"
                  />
                </MKBox>
              </Grid>
              <Grid item xs={12} md={6}>
                <MKBox mb={5}>
                  <DefaultInfoCard
                    title="Affordable"
                    description="I am proud to offer competitive and affordable pricing for our design services. I believe in making high-quality design accessible to a wide range of clients, regardless of their budget constraints"
                  />
                </MKBox>
              </Grid>
              <Grid item xs={12} md={6}>
                <MKBox mb={{ xs: 5, md: 0 }}>
                  <DefaultInfoCard
                    title="Skillfull"
                    description="I pride myselfs on delivering high-quality and creative design solutions. I am dedicated to pushing the boundaries of creativity and craftsmanship in every project we undertake."
                  />
                </MKBox>
              </Grid>
              <Grid item xs={12} md={6}>
                <MKBox mb={{ xs: 5, md: 0 }}>
                  <DefaultInfoCard
                    title="Main Focus on Customer Satisfaction"
                    description="Customer satisfaction is my main focus. I believe that a successful project goes beyond delivering a visually appealing design—it involves understanding and meeting our clients' unique needs and exceeding their expectations."
                  />
                </MKBox>
              </Grid>
            </Grid>
          </Grid>
          <Grid
            item
            xs={12}
            lg={4}
            sx={{ ml: 'auto', mt: { xs: 3, lg: 0 } }}
          >
            <CenteredBlogCard
              image={AN}
              title="Nimra Abdullah"
              description=
              "I am a remarkable designer who consistently delivers outstanding results. My attention to detail, creativity, and commitment to customer satisfaction are truly commendable. I possess a rare combination of artistic talent, technical expertise, and a deep understanding of design principles."
              action={{
                type: 'internal',
                route: '/pages/landing-pages/contact-us',
                color: 'info',
                label: 'Contact us',
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Information;
