import javax.swing.*;
import java.awt.*;
import java.awt.event.*;

public class RobloxMenu extends JFrame {

    private JPanel menu;

    public RobloxMenu() {
        setTitle("Roblox Menu");
        setSize(300, 200);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLayout(new BorderLayout());

        menu = new JPanel();
        JButton kickButton = new JButton("Kick");

        kickButton.addActionListener(e -> {
            System.out.println("Kick button clicked");
            // Add your kick code here
        });

        menu.add(kickButton);
        menu.setVisible(false);

        add(menu, BorderLayout.CENTER);

        KeyboardFocusManager.getCurrentKeyboardFocusManager()
            .addKeyEventDispatcher(new KeyEventDispatcher() {
                public boolean dispatchKeyEvent(KeyEvent e) {
                    if (e.getID() == KeyEvent.KEY_PRESSED 
                        && e.getKeyCode() == KeyEvent.VK_TAB) {

                        menu.setVisible(!menu.isVisible());
                        return true;
                    }
                    return false;
                }
            });

        setVisible(true);
    }

    public static void main(String[] args) {
        new RobloxMenu();
    }
}
