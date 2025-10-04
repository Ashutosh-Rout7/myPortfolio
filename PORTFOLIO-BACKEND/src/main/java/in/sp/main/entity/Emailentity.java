package in.sp.main.entity;

import org.springframework.context.annotation.Configuration;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Configuration
public class Emailentity 
{
   private String emailmsg;
}
